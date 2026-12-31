import {beforeEach, describe, expect, it, vi} from 'vitest';
import {fireEvent, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {http, HttpResponse} from 'msw';
import {apiUrl, urlWeb} from '@constants/apiEndpoints';
import {AVATAR_UPLOAD, DEFAULT_AVATAR} from '@constants/avatars';
import {PHOTO_ERRORS, PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {
    createGate,
    getCurrentAvatar,
    jane,
    profileUrl,
    renderProfile,
    respondWith,
} from '@pages/Profile/profile.testUtils';
import {getAvatarLabel, getPhotoError} from '@pages/Profile/profile.utils';
import {server} from '@src/testUtils/mswServer';

const uploadUrl = `${apiUrl}${urlWeb.uploadAvatar}`;
const janeWithPhoto = {...jane, avatarUrl: 'https://images.test/jane.webp'};
const photo = new File(['photo'], 'me.png', {type: 'image/png'});
const otherPhoto = new File(['other'], 'other.webp', {type: 'image/webp'});
const createObjectURL = vi.fn();
const revokeObjectURL = vi.fn();

const getButton = (name: string) => screen.getByRole('button', {name});
const queryPreview = () => screen.queryByRole('img', {name: PROFILE_TEXTS.PREVIEW_ALT});
const chooseFile = (file: File) =>
    userEvent.upload(screen.getByLabelText(PROFILE_TEXTS.UPLOAD_TITLE, {selector: 'input'}), file, {
        applyAccept: false,
    });

describe('AvatarUpload', () => {
    beforeEach(() => {
        let count = 0;
        createObjectURL.mockReset().mockImplementation(() => `blob:photo-${(count += 1)}`);
        revokeObjectURL.mockReset();
        URL.createObjectURL = createObjectURL;
        URL.revokeObjectURL = revokeObjectURL;
        server.use(http.get(profileUrl, () => new HttpResponse(null, {status: 500})));
    });

    it('accepts a file of exactly 2 MB and rejects one byte more', () => {
        const size = AVATAR_UPLOAD.MAX_FILE_SIZE_BYTES;

        expect(getPhotoError({type: 'image/jpeg', size})).toBeNull();
        expect(getPhotoError({type: 'image/jpeg', size: size + 1})).toBe(PHOTO_ERRORS.SIZE);
    });

    it('previews the photo, then uploads it as multipart and updates the store', async () => {
        const contentTypes: (string | null)[] = [];
        const uploading = createGate();
        server.use(
            http.post(uploadUrl, async ({request}) => {
                contentTypes.push(request.headers.get('content-type'));
                await uploading.opened;
                return respondWith(janeWithPhoto);
            })
        );
        const {store} = renderProfile();
        const user = userEvent.setup();

        await chooseFile(photo);
        expect(queryPreview()).toHaveAttribute('src', 'blob:photo-1');
        expect(getCurrentAvatar()).toHaveAttribute('src', DEFAULT_AVATAR);

        await user.click(getButton(PROFILE_TEXTS.SAVE_PHOTO));
        const saving = getButton(PROFILE_TEXTS.UPLOADING);
        expect(saving).toHaveAttribute('aria-busy', 'true');
        expect(saving).toHaveFocus();
        await user.click(saving);
        await user.click(getButton(PROFILE_TEXTS.CANCEL));
        await user.click(getButton(getAvatarLabel('luna')));
        expect(queryPreview()).toBeInTheDocument();
        saving.focus();
        uploading.open();

        await waitFor(() => expect(queryPreview()).not.toBeInTheDocument());
        expect(getCurrentAvatar()).toHaveAttribute('src', janeWithPhoto.avatarUrl);
        expect(store.getState().auth.user).toEqual(janeWithPhoto);
        expect(contentTypes).toEqual([expect.stringMatching(/^multipart\/form-data; ?boundary=/)]);
        expect(revokeObjectURL).toHaveBeenCalledWith('blob:photo-1');
        expect(getButton(PROFILE_TEXTS.CHOOSE_PHOTO)).toHaveFocus();
    });

    it.each([
        ['a PDF', new File(['pdf'], 'me.pdf', {type: 'application/pdf'}), PHOTO_ERRORS.TYPE],
        [
            'a file over 2 MB',
            new File([new Uint8Array(AVATAR_UPLOAD.MAX_FILE_SIZE_BYTES + 1)], 'big.png', {
                type: 'image/png',
            }),
            PHOTO_ERRORS.SIZE,
        ],
    ])('rejects %s without a preview', async (_, file, message) => {
        renderProfile();

        await chooseFile(file);

        expect(screen.getByRole('alert')).toHaveTextContent(message);
        expect(queryPreview()).not.toBeInTheDocument();
        expect(createObjectURL).not.toHaveBeenCalled();

        await chooseFile(photo);
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        expect(queryPreview()).toBeInTheDocument();
    });

    it('rejects a photo the browser cannot open', async () => {
        renderProfile();
        await chooseFile(photo);

        fireEvent.error(screen.getByRole('img', {name: PROFILE_TEXTS.PREVIEW_ALT}));

        expect(screen.getByRole('alert')).toHaveTextContent(PHOTO_ERRORS.UNREADABLE);
        expect(queryPreview()).not.toBeInTheDocument();
    });

    it.each([
        [400, 'avatar dimensions are too large'],
        [413, 'avatar must be 2 MB or smaller'],
        [429, 'Too many uploads, please try again later'],
    ])(
        'shows the API error for a %i and keeps the preview for a retry',
        async (status, message) => {
            server.use(
                http.post(
                    uploadUrl,
                    () => HttpResponse.json({success: false, error: {message}}, {status}),
                    {once: true}
                ),
                http.post(uploadUrl, () => respondWith(janeWithPhoto))
            );
            renderProfile();
            await chooseFile(photo);

            await userEvent.click(getButton(PROFILE_TEXTS.SAVE_PHOTO));
            expect(await screen.findByRole('alert')).toHaveTextContent(message);
            expect(queryPreview()).toBeInTheDocument();
            expect(getButton(PROFILE_TEXTS.SAVE_PHOTO)).toHaveFocus();
            expect(screen.getByRole('region', {name: PROFILE_TEXTS.UPLOAD_TITLE})).toContainElement(
                screen.getByRole('alert')
            );

            await userEvent.click(getButton(PROFILE_TEXTS.SAVE_PHOTO));
            await waitFor(() => expect(queryPreview()).not.toBeInTheDocument());
            expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        }
    );

    it('revokes the preview URL on change, cancel and unmount', async () => {
        const {unmount} = renderProfile();

        await chooseFile(photo);
        await chooseFile(otherPhoto);
        expect(revokeObjectURL.mock.calls).toEqual([['blob:photo-1']]);

        await userEvent.click(getButton(PROFILE_TEXTS.CANCEL));
        expect(queryPreview()).not.toBeInTheDocument();
        expect(getButton(PROFILE_TEXTS.CHOOSE_PHOTO)).toHaveFocus();
        expect(revokeObjectURL.mock.calls).toEqual([['blob:photo-1'], ['blob:photo-2']]);

        await chooseFile(otherPhoto);
        unmount();
        expect(revokeObjectURL).toHaveBeenLastCalledWith('blob:photo-3');
    });
});

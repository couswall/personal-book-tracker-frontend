import {expect, Locator, Page, test} from '@playwright/test';
import {buildLoginSuccessBody, endpoints, loginToDashboard, mockJson} from './mocks/api';
import {NAVBAR_ARIA_LABELS} from '@components/Navbar/constants';
import {AVATAR_KEYS, AVATAR_UPLOAD, DEFAULT_AVATAR} from '@constants/avatars';
import {getBuiltInAvatarSrc} from '@helpers/getAvatarSrc';
import {PHOTO_ERRORS, PROFILE_TEXTS} from '@pages/Profile/profile.constants';
import {getAvatarLabel} from '@pages/Profile/profile.utils';

const photoPath = 'public/assets/avatars/theo.webp';
const uploadedUrl = 'https://images.test/users/1/avatar.webp';

const userBody = (avatar: {avatarKey?: string; avatarUrl?: string} = {}) => ({
    success: true,
    message: '',
    data: {user: {...buildLoginSuccessBody().data.user, ...avatar}},
});

const openProfile = async (page: Page) => {
    await loginToDashboard(page);
    await page.getByRole('button', {name: NAVBAR_ARIA_LABELS.OPEN_ACCOUNT_MENU}).click();
    // The menu icons are part of the accessible name in a real browser.
    await page.getByRole('button', {name: /Profile$/}).click();
    await expect(page.getByRole('heading', {name: PROFILE_TEXTS.TITLE, level: 1})).toBeVisible();
};

const navbarImage = (page: Page) =>
    page.getByRole('button', {name: NAVBAR_ARIA_LABELS.OPEN_ACCOUNT_MENU}).locator('img');

/** Checks the image really loaded: a missing one would be swapped for the default avatar. */
const expectLoadedImage = (image: Locator, src: string) =>
    expect
        .poll(() =>
            image.evaluate((element: HTMLImageElement) => ({
                src: element.getAttribute('src'),
                isLoaded: element.complete && element.naturalWidth > 0,
            }))
        )
        .toEqual({src, isLoaded: true});

test.describe('Profile avatar', () => {
    test('loads every built-in image', async ({page}) => {
        await mockJson(page, endpoints.getMyProfile, userBody(), {method: 'GET'});
        await openProfile(page);

        for (const key of AVATAR_KEYS) {
            const option = page.getByRole('button', {name: getAvatarLabel(key)});
            await expectLoadedImage(option.locator('img'), getBuiltInAvatarSrc(key));
        }
    });

    test('chooses a built-in avatar', async ({page}) => {
        await mockJson(page, endpoints.getMyProfile, userBody(), {method: 'GET'});
        await mockJson(page, endpoints.avatar, userBody({avatarKey: 'luna'}), {method: 'PUT'});
        await openProfile(page);
        await expectLoadedImage(navbarImage(page), DEFAULT_AVATAR);

        const luna = page.getByRole('button', {name: getAvatarLabel('luna')});
        const [request] = await Promise.all([
            page.waitForRequest((sent) => sent.method() === 'PUT'),
            luna.click(),
        ]);

        expect(request.postDataJSON()).toEqual({avatarKey: 'luna'});
        await expect(luna).toHaveAttribute('aria-pressed', 'true');
        await expectLoadedImage(navbarImage(page), getBuiltInAvatarSrc('luna'));
    });

    test('previews a photo and uploads it', async ({page}) => {
        await page.route(uploadedUrl, (route) => route.fulfill({path: photoPath}));
        await mockJson(page, endpoints.getMyProfile, userBody(), {method: 'GET'});
        await mockJson(page, endpoints.uploadAvatar, userBody({avatarUrl: uploadedUrl}), {
            method: 'POST',
        });
        await openProfile(page);

        const [fileChooser] = await Promise.all([
            page.waitForEvent('filechooser'),
            page.getByRole('button', {name: PROFILE_TEXTS.CHOOSE_PHOTO}).click(),
        ]);
        await fileChooser.setFiles(photoPath);

        const preview = page.getByRole('img', {name: PROFILE_TEXTS.PREVIEW_ALT});
        await expect(preview).toBeVisible();
        await expectLoadedImage(navbarImage(page), DEFAULT_AVATAR);

        const [request] = await Promise.all([
            page.waitForRequest((sent) => sent.url().endsWith(endpoints.uploadAvatar)),
            page.getByRole('button', {name: PROFILE_TEXTS.SAVE_PHOTO}).click(),
        ]);

        expect(request.headers()['content-type']).toMatch(/^multipart\/form-data; boundary=/);
        await expect(preview).toBeHidden();
        await expectLoadedImage(navbarImage(page), uploadedUrl);
    });

    test('rejects a PDF and a photo over 2 MB without uploading them', async ({page}) => {
        const uploads: string[] = [];
        page.on('request', (request) => {
            if (request.url().endsWith(endpoints.uploadAvatar)) uploads.push(request.url());
        });
        await mockJson(page, endpoints.getMyProfile, userBody(), {method: 'GET'});
        await openProfile(page);

        const input = page.locator('input[type="file"]');
        const save = page.getByRole('button', {name: PROFILE_TEXTS.SAVE_PHOTO});

        await input.setInputFiles({
            name: 'book.pdf',
            mimeType: 'application/pdf',
            buffer: Buffer.from('%PDF-1.4'),
        });
        await expect(page.getByRole('alert')).toHaveText(PHOTO_ERRORS.TYPE);
        await expect(save).toBeHidden();

        await input.setInputFiles({
            name: 'huge.png',
            mimeType: 'image/png',
            buffer: Buffer.alloc(AVATAR_UPLOAD.MAX_FILE_SIZE_BYTES + 1),
        });
        await expect(page.getByRole('alert')).toHaveText(PHOTO_ERRORS.SIZE);
        await expect(save).toBeHidden();

        expect(uploads).toEqual([]);
        await expectLoadedImage(navbarImage(page), DEFAULT_AVATAR);
    });

    test('goes back to the default avatar', async ({page}) => {
        await mockJson(page, endpoints.getMyProfile, userBody({avatarKey: 'luna'}), {
            method: 'GET',
        });
        await mockJson(page, endpoints.avatar, userBody(), {method: 'DELETE'});
        await openProfile(page);
        await expectLoadedImage(navbarImage(page), getBuiltInAvatarSrc('luna'));

        const useDefault = page.getByRole('button', {name: PROFILE_TEXTS.USE_DEFAULT});
        await useDefault.click();

        await expectLoadedImage(navbarImage(page), DEFAULT_AVATAR);
        await expect(useDefault).toBeDisabled();
    });
});

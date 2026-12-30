import {describe, expect, it} from 'vitest';
import {authSlice, cleanErrorMessages, updateUser} from '@store/auth/authSlice';
import {loginUser, logoutUser, refreshToken, registerUser} from '@store/auth/thunks';
import {
    AuthStatus,
    IAuthSliceState,
    ILoginParams,
    ILoginSuccessRes,
    IRegisterUserParams,
    IUser,
} from '@store/auth/interfaces';
import {GENERAL_ERROR_MSGS} from '@constants/errorMessages';

const noopNavigate = () => {};
const credentials: ILoginParams = {emailOrUsername: 'jane', password: 'secret'};
const newUser: IRegisterUserParams = {
    fullName: 'Jane Doe',
    username: 'jane',
    email: 'jane@test.com',
    password: 'Secret1!',
};
const loginSuccessRes: ILoginSuccessRes = {
    user: {
        id: 1,
        fullName: 'Jane Doe',
        username: 'jane',
        email: 'jane@test.com',
        avatarKey: null,
        avatarUrl: null,
    },
    token: 'abc123',
};

const getInitialState = (): IAuthSliceState => authSlice.reducer(undefined, {type: '@@INIT'});

describe('authSlice reducers', () => {
    it('returns the checking status by default', () => {
        expect(getInitialState().status).toBe(AuthStatus.Checking);
    });

    it('logoutUser.fulfilled clears the session and sets the status to NoAuthenticated', () => {
        const authenticatedState: IAuthSliceState = {
            ...getInitialState(),
            status: AuthStatus.Authenticated,
            token: 'abc123',
            user: loginSuccessRes.user,
        };

        const state = authSlice.reducer(authenticatedState, logoutUser.fulfilled(undefined, ''));

        expect(state).toEqual({...getInitialState(), status: AuthStatus.NoAuthenticated});
    });

    it('cleanErrorMessages clears every error message', () => {
        const stateWithErrors: IAuthSliceState = {
            ...getInitialState(),
            errors: {
                loginErrorMsg: 'bad login',
                registerUserErrorMsg: 'bad register',
                refreshTokenErrorMsg: 'bad refresh',
            },
        };

        const state = authSlice.reducer(stateWithErrors, cleanErrorMessages());

        expect(state.errors).toEqual(getInitialState().errors);
    });

    it('updateUser replaces the signed-in user and keeps the session', () => {
        const signedIn = authSlice.reducer(
            getInitialState(),
            refreshToken.fulfilled(loginSuccessRes, 'reqId')
        );
        const updatedUser: IUser = {...loginSuccessRes.user, avatarKey: 'luna'};

        const state = authSlice.reducer(signedIn, updateUser(updatedUser));

        expect(state).toEqual({...signedIn, user: updatedUser});
    });

    it('updateUser ignores a user who is no longer signed in', () => {
        const signedOut = authSlice.reducer(getInitialState(), logoutUser.fulfilled(undefined, ''));

        const state = authSlice.reducer(signedOut, updateUser(loginSuccessRes.user));

        expect(state).toEqual(signedOut);
    });
});

describe('authSlice extraReducers - loginUser', () => {
    it('sets the loading flag on pending without changing the status', () => {
        const loggedOutState: IAuthSliceState = {
            ...getInitialState(),
            status: AuthStatus.NoAuthenticated,
        };

        const state = authSlice.reducer(
            loggedOutState,
            loginUser.pending('reqId', {credentials, navigate: noopNavigate})
        );

        expect(state.loadings.loginLoading).toBe(true);
        expect(state.status).toBe(AuthStatus.NoAuthenticated);
    });

    it('stores the user and token on fulfilled', () => {
        const state = authSlice.reducer(
            getInitialState(),
            loginUser.fulfilled(loginSuccessRes, 'reqId', {credentials, navigate: noopNavigate})
        );

        expect(state.status).toBe(AuthStatus.Authenticated);
        expect(state.user).toEqual(loginSuccessRes.user);
        expect(state.token).toBe(loginSuccessRes.token);
        expect(state.loadings.loginLoading).toBe(false);
    });

    it('stores the rejection message on rejected', () => {
        const state = authSlice.reducer(
            getInitialState(),
            loginUser.rejected(
                new Error('failed'),
                'reqId',
                {credentials, navigate: noopNavigate},
                'Invalid credentials'
            )
        );

        expect(state.status).toBe(AuthStatus.NoAuthenticated);
        expect(state.loadings.loginLoading).toBe(false);
        expect(state.errors.loginErrorMsg).toBe('Invalid credentials');
    });

    it('falls back to the unknown error message when the rejection has no payload', () => {
        const state = authSlice.reducer(
            getInitialState(),
            loginUser.rejected(new Error('failed'), 'reqId', {credentials, navigate: noopNavigate})
        );

        expect(state.errors.loginErrorMsg).toBe(GENERAL_ERROR_MSGS.UNKNOWN_ERROR);
    });
});

describe('authSlice extraReducers - registerUser', () => {
    it('stores the user and token on fulfilled', () => {
        const state = authSlice.reducer(
            getInitialState(),
            registerUser.fulfilled(loginSuccessRes, 'reqId', {newUser, navigate: noopNavigate})
        );

        expect(state.status).toBe(AuthStatus.Authenticated);
        expect(state.token).toBe(loginSuccessRes.token);
    });

    it('stores the rejection message on rejected', () => {
        const state = authSlice.reducer(
            getInitialState(),
            registerUser.rejected(
                new Error('failed'),
                'reqId',
                {newUser, navigate: noopNavigate},
                'Username already taken'
            )
        );

        expect(state.status).toBe(AuthStatus.NoAuthenticated);
        expect(state.errors.registerUserErrorMsg).toBe('Username already taken');
    });
});

describe('authSlice extraReducers - refreshToken', () => {
    it('refreshes the user and token on fulfilled without touching login/register state', () => {
        const state = authSlice.reducer(
            getInitialState(),
            refreshToken.fulfilled(loginSuccessRes, 'reqId')
        );

        expect(state.status).toBe(AuthStatus.Authenticated);
        expect(state.token).toBe(loginSuccessRes.token);
    });

    it('logs the user out and stores the rejection message on rejected', () => {
        const authenticatedState: IAuthSliceState = {
            ...getInitialState(),
            status: AuthStatus.Authenticated,
            token: 'abc123',
            user: loginSuccessRes.user,
        };

        const state = authSlice.reducer(
            authenticatedState,
            refreshToken.rejected(new Error('failed'), 'reqId', undefined, 'Session expired')
        );

        expect(state.status).toBe(AuthStatus.NoAuthenticated);
        expect(state.token).toBe('');
        expect(state.user).toEqual(getInitialState().user);
        expect(state.errors.refreshTokenErrorMsg).toBe('Session expired');
    });
});

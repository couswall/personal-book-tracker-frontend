import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {loginUser, logoutUser, registerUser, refreshToken} from '@store/auth/thunks';
import {GENERAL_ERROR_MSGS} from '@constants/errorMessages';
import {AuthStatus, IAuthSliceState, ILoginSuccessRes, IUser} from '@store/auth/interfaces';

const initialState: IAuthSliceState = {
    status: AuthStatus.Checking,
    user: {
        id: 0,
        fullName: '',
        username: '',
        email: '',
        avatarKey: null,
        avatarUrl: null,
    },
    token: '',
    loadings: {
        loginLoading: false,
        registerUserLoading: false,
        refreshTokenLoading: false,
    },
    errors: {
        loginErrorMsg: undefined,
        registerUserErrorMsg: undefined,
        refreshTokenErrorMsg: undefined,
    },
};

const clearSession = (state: IAuthSliceState) => {
    state.status = AuthStatus.NoAuthenticated;
    state.user = initialState.user;
    state.token = initialState.token;
    state.loadings = initialState.loadings;
    state.errors = initialState.errors;
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        cleanErrorMessages: (state) => {
            state.errors = initialState.errors;
        },
        updateUser: (state, action: PayloadAction<IUser>) => {
            if (action.payload.id !== state.user.id) return;
            state.user = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loadings.loginLoading = true;
                state.errors.loginErrorMsg = undefined;
            })
            .addCase(loginUser.fulfilled, (state, action: PayloadAction<ILoginSuccessRes>) => {
                state.status = AuthStatus.Authenticated;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.loadings.loginLoading = false;
                state.errors.loginErrorMsg = undefined;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = AuthStatus.NoAuthenticated;
                state.loadings.loginLoading = false;
                state.errors.loginErrorMsg =
                    typeof action.payload === 'string'
                        ? action.payload
                        : GENERAL_ERROR_MSGS.UNKNOWN_ERROR;
            })
            .addCase(registerUser.pending, (state) => {
                state.loadings.registerUserLoading = true;
                state.errors.registerUserErrorMsg = undefined;
            })
            .addCase(registerUser.fulfilled, (state, action: PayloadAction<ILoginSuccessRes>) => {
                state.status = AuthStatus.Authenticated;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.loadings.registerUserLoading = false;
                state.errors.registerUserErrorMsg = undefined;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.status = AuthStatus.NoAuthenticated;
                state.loadings.registerUserLoading = false;
                state.errors.registerUserErrorMsg =
                    typeof action.payload === 'string'
                        ? action.payload
                        : GENERAL_ERROR_MSGS.UNKNOWN_ERROR;
            })
            .addCase(refreshToken.pending, (state) => {
                state.loadings.refreshTokenLoading = true;
                state.errors.refreshTokenErrorMsg = undefined;
            })
            .addCase(refreshToken.fulfilled, (state, action: PayloadAction<ILoginSuccessRes>) => {
                state.status = AuthStatus.Authenticated;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.loadings.refreshTokenLoading = false;
                state.errors.refreshTokenErrorMsg = undefined;
            })
            .addCase(refreshToken.rejected, (state, action) => {
                state.status = AuthStatus.NoAuthenticated;
                state.user = initialState.user;
                state.token = initialState.token;
                state.loadings.refreshTokenLoading = false;
                state.errors.refreshTokenErrorMsg =
                    typeof action.payload === 'string'
                        ? action.payload
                        : GENERAL_ERROR_MSGS.UNKNOWN_ERROR;
            })
            .addCase(logoutUser.fulfilled, clearSession);
    },
});

export const {cleanErrorMessages, updateUser} = authSlice.actions;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const loginUser = createAsyncThunk(
	'auth/loginUser',
	async ({ username, password }, { rejectWithValue }) => {
		try {
			// Backend: POST http://localhost:5000/api/auth/login
			const response = await axios.post('http://localhost:5000/api/auth/login', {
				email: username,
				password,
			});

			const data = response.data;

			if (data.token) {
				localStorage.setItem('token', data.token);
			}

			return data;
		} catch (error) {
			if (error.response && error.response.data && error.response.data.message) {
				return rejectWithValue(error.response.data.message);
			}
			return rejectWithValue('Có lỗi xảy ra khi kết nối server');
		}
	}
);

const initialState = {
	user: null,
	token: null,
	isLoggedIn: false,
	status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
	error: null,
};

export const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		logout: (state) => {
			state.user = null;
			state.token = null;
			state.isLoggedIn = false;
			state.status = 'idle';
			state.error = null;
			localStorage.removeItem('token');
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(loginUser.pending, (state) => {
				state.status = 'loading';
				state.error = null;
			})
			.addCase(loginUser.fulfilled, (state, action) => {
				state.status = 'succeeded';
				state.isLoggedIn = true;

				state.user = action.payload.user || null;
				state.token = action.payload.token || null;
			})
			.addCase(loginUser.rejected, (state, action) => {
				state.status = 'failed';
				state.error = action.payload;
			});
	},
});

export const { logout } = authSlice.actions;

export const selectIsLoggedIn = (state) => state.auth.isLoggedIn;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;

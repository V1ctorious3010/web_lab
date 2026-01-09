import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, selectIsLoggedIn, selectAuthStatus, selectAuthError } from '../features/authSlice';

function LoginPage() {
	const [username, setUsername] = useState('test@example.com');
	const [password, setPassword] = useState('123456');

	const dispatch = useDispatch();
	const navigate = useNavigate();

	const isLoggedIn = useSelector(selectIsLoggedIn);
	const authStatus = useSelector(selectAuthStatus);
	const authError = useSelector(selectAuthError);

	useEffect(() => {
		if (isLoggedIn) {
			navigate('/dashboard');
		}
	}, [isLoggedIn, navigate]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (authStatus !== 'loading') {
			dispatch(loginUser({ username, password }));
		}
	};

	return (
		<div className="flex items-center justify-center min-h-screen bg-gray-100">
			<div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
				<h2 className="text-2xl font-bold text-center text-gray-900">
					Đăng nhập hệ thống
				</h2>
				<form className="space-y-6" onSubmit={handleSubmit}>
					<div>
						<label
							htmlFor="username"
							className="block text-sm font-medium text-gray-700"
						>
							Tên đăng nhập
						</label>
						<input
							id="username"
							type="text"
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							required
							className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
						/>
					</div>
					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium text-gray-700"
						>
							Mật khẩu
						</label>
						<input
							id="password"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
							className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
						/>
					</div>

					{authStatus === 'failed' && (
						<p className="text-sm text-red-600">{authError}</p>
					)}

					<div>
						<button
							type="submit"
							disabled={authStatus === 'loading'}
							className="w-full px-4 py-2 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
						>
							{authStatus === 'loading' ? 'Đang xử lý...' : 'Đăng nhập'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}

export default LoginPage;
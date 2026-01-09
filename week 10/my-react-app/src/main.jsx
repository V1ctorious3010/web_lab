import React, { useState, useEffect, useContext, createContext, useRef, useReducer } from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Outlet, Link, useNavigate } from 'react-router-dom';
import { store } from './store.js';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { selectIsLoggedIn, logout } from './features/authSlice.js';

import './index.css';

import LoginPage from './routes/LoginPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//1.useState
function Counter() {
	const [count, setCount] = useState(0);

	return (
		<div>
			<h3>1. useState</h3>
			<p>click: {count} lần</p>
			<button onClick={() => setCount(count + 1)}>
				Click
			</button>
			<button onClick={() => setCount(0)}>
				Reset
			</button>
		</div>
	);
}

//2.useEffect
function UserProfile() {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchUser = async () => {
			try {
				setLoading(true);
				await new Promise(resolve => setTimeout(resolve, 1000));
				const fakeUserData = { name: "bauss", email: "baussqd@gmail.com" };
				setUser(fakeUserData);
			} catch (error) {
				console.error("Lỗi khi fetch data:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchUser();
	}, []);

	return (
		<div>
			<h3>2. useEffect</h3>
			{loading && <p>Loading...</p>}
			{user && (
				<div>
					<p><strong>Name:</strong> {user.name}</p>
					<p><strong>Email:</strong> {user.email}</p>
				</div>
			)}
		</div>
	);
}

//3.useContext
const ThemeContext = createContext('light');

function ThemeProviderComponent() {
	const [theme, setTheme] = useState('light');

	const toggleTheme = () => {
		setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
	};

	const contextValue = { theme, toggleTheme };

	return (
		<ThemeContext.Provider value={contextValue}>
			<div style={{
				background: theme === 'light' ? '#fff' : '#333',
				color: theme === 'light' ? '#333' : '#fff',
				padding: '20px',
				borderRadius: '8px',
				border: '1px solid #ccc'
			}}>
				<h3>3. useContext</h3>
				<ThemedButton />
			</div>
		</ThemeContext.Provider>
	);
}

function ThemedButton() {
	const { theme, toggleTheme } = useContext(ThemeContext);

	return (
		<button onClick={toggleTheme}>
			Chuyển sang {theme === 'light' ? 'Dark' : 'Light'} Mode
		</button>
	);
}

//4.useRef
function FocusInput() {
	const inputRef = useRef(null);

	const handleFocus = () => {

		if (inputRef.current) {
			inputRef.current.focus();
		}
	};

	return (
		<div>
			<h3>4. Ví dụ `useRef` (Focus Input)</h3>
			<input
				ref={inputRef}
				type="text"
				placeholder="Input"
			/>
			<button onClick={handleFocus} style={{ marginLeft: '10px' }}>
				Focus Input
			</button>
		</div>
	);
}

//5.useReducer
const ACTIONS = {
	ADD_TODO: 'add-todo',
	TOGGLE_TODO: 'toggle-todo',
	DELETE_TODO: 'delete-todo'
};

function reducer(todos, action) {
	switch (action.type) {
		case ACTIONS.ADD_TODO:
			const newTodo = {
				id: Date.now(),
				text: action.payload.text,
				completed: false
			};
			return [...todos, newTodo];
		case ACTIONS.TOGGLE_TODO:
			return todos.map(todo =>
				todo.id === action.payload.id
					? { ...todo, completed: !todo.completed }
					: todo
			);
		case ACTIONS.DELETE_TODO:
			return todos.filter(todo => todo.id !== action.payload.id);
		default:
			return todos;
	}
}

function TodoApp() {
	const [todos, dispatch] = useReducer(reducer, []);
	const [inputText, setInputText] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!inputText) return;
		dispatch({ type: ACTIONS.ADD_TODO, payload: { text: inputText } });
		setInputText('');
	};

	return (
		<div>
			<h3>5. useReducer (Todo List)</h3>
			<form onSubmit={handleSubmit}>
				<input
					type="text"
					value={inputText}
					onChange={(e) => setInputText(e.target.value)}
					placeholder="..."
				/>
				<button type="submit">Add</button>
			</form>

			<ul style={{ listStyle: 'none', paddingLeft: 0 }}>
				{todos.map(todo => (
					<li key={todo.id} style={{ margin: '10px 0' }}>
						<span
							style={{
								cursor: 'pointer',
								textDecoration: todo.completed ? 'line-through' : 'none'
							}}
							onClick={() => dispatch({ type: ACTIONS.TOGGLE_TODO, payload: { id: todo.id } })}
						>
							{todo.text}
						</span>
						<button
							style={{ marginLeft: '10px', color: 'red', background: 'none', border: '1px solid red', cursor: 'pointer' }}
							onClick={() => dispatch({ type: ACTIONS.DELETE_TODO, payload: { id: todo.id } })}
						>
							Delete
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

function HooksDemoPage() {
	return (
		<div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
			<h1>Hiển thị 5 React Hooks</h1>

			<div style={{ margin: '20px 0', border: '1px solid #eee', padding: '10px' }}>
				<Counter />
			</div>

			<div style={{ margin: '20px 0', border: '1px solid #eee', padding: '10px' }}>
				<UserProfile />
			</div>

			<div style={{ margin: '20px 0', border: '1px solid #eee', padding: '10px' }}>
				<ThemeProviderComponent />
			</div>

			<div style={{ margin: '20px 0', border: '1px solid #eee', padding: '10px' }}>
				<FocusInput />
			</div>

			<div style={{ margin: '20px 0', border: '1px solid #eee', padding: '10px' }}>
				<TodoApp />
			</div>
		</div>
	);
}


const HomePage = () => <h2>Trang Chủ Công Khai</h2>;

const DashboardPage = () => {
	return (
		<div>
			<h2 className="text-2xl font-bold">Chào mừng đến Dashboard!</h2>
			<p>Bạn đã đăng nhập thành công.</p>
		</div>
	);
};

const Layout = () => {
	const isLoggedIn = useSelector(selectIsLoggedIn);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const handleLogout = () => {
		dispatch(logout());
		navigate('/login');
	};

	return (
		<div>
			<nav className="p-4 bg-gray-800 text-white flex justify-between">
				<div>
					{}
					<Link to="/hooks" className="mr-4 hover:text-gray-300">Hooks Demo</Link>
				</div>
				<div>
					{isLoggedIn ? (
						<button onClick={handleLogout} className="hover:text-gray-300">
							Đăng xuất
						</button>
					) : (
						<Link to="/login" className="hover:text-gray-300">Đăng nhập</Link>
					)}
				</div>
			</nav>
			<hr />
			<div className="p-4">
				<Outlet />
			</div>
		</div>
	);
};

const router = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: 'login',
				element: <LoginPage />,
			},
			{
				element: <ProtectedRoute />,
				children: [
					{
						path: 'dashboard',
						element: <DashboardPage />,
					},
				],
			},
			{
				path: 'hooks',
				element: <HooksDemoPage />
			}
		],
	},
]);

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		{ }
		<Provider store={store}>
			<RouterProvider router={router} />
		</Provider>
		{ }
	</React.StrictMode>,
);
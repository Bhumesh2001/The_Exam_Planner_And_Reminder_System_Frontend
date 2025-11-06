import React, { useState } from 'react';
import api, { setToken } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const nav = useNavigate();

    async function submit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            const resp = await api.post('/auth/login', { email, password });
            const { token, user } = resp.data;

            // Save token & user data
            localStorage.setItem('token', token);
            setToken(token);
            localStorage.setItem('user', JSON.stringify(user));

            // Role-based redirect
            if (user.role === 'admin') {
                nav('/admin');
            } else {
                nav('/');
            }
        } catch (err) {
            alert(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 text-white px-4">
            <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-gray-700">
                <h2 className="text-3xl font-bold text-center mb-6 text-white">
                    Welcome Back
                </h2>

                <form onSubmit={submit} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-2 rounded-lg text-lg font-medium transition ${loading
                            ? 'bg-gray-600 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-5">
                    Don’t have an account?{' '}
                    <Link
                        to="/register"
                        className="text-blue-400 hover:text-blue-500 font-medium transition"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
};

import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);
    const nav = useNavigate();

    useEffect(() => {
        const fetchReminders = async () => {
            try {
                const res = await api.get('/reminders');
                setReminders(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchReminders();
        const t = setInterval(fetchReminders, 60000); // poll every minute
        return () => clearInterval(t);
    }, []);

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        nav('/login');
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">
            {/* Header */}
            <header className="flex items-center justify-between mb-10">
                <h1 className="text-3xl font-bold text-white tracking-wide">
                    Dashboard
                </h1>
                <button
                    onClick={logout}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 transition rounded-lg text-sm font-medium"
                >
                    Logout
                </button>
            </header>

            {/* Navigation */}
            <nav className="flex gap-6 mb-10 border-b border-gray-700 pb-3 text-gray-300">
                <Link
                    to="/exams"
                    className="hover:text-blue-400 transition font-medium"
                >
                    Exams
                </Link>
                <Link
                    to="/notes"
                    className="hover:text-blue-400 transition font-medium"
                >
                    Notes
                </Link>
                <Link to="/reminders" className="hover:text-blue-400 transition font-medium">
                    Reminders
                </Link>
            </nav>

            {/* Reminders Section */}
            <section className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6 max-w-3xl mx-auto">
                <h3 className="text-2xl font-semibold mb-5 text-white">
                    Upcoming Reminders
                </h3>

                {loading ? (
                    <p className="text-gray-400 text-center">Loading reminders...</p>
                ) : reminders.length === 0 ? (
                    <p className="text-gray-400 text-center">No upcoming reminders.</p>
                ) : (
                    <ul className="divide-y divide-gray-700">
                        {reminders.map((r) => (
                            <li key={r._id} className="py-3 flex justify-between">
                                <span className="text-gray-200">{r.message}</span>
                                <span className="text-sm text-gray-400">
                                    {new Date(r.remindAt).toLocaleString()}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
};

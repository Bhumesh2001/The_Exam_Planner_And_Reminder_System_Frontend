import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function AdminPanel() {
    const [users, setUsers] = useState([]);
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);
    const nav = useNavigate();

    useEffect(() => {
        async function loadData() {
            try {
                const [userRes, examRes] = await Promise.all([
                    api.get('/admin/users'),
                    api.get('/admin/exams'),
                ]);
                setUsers(userRes.data);
                setExams(examRes.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    // ✅ Logout Function
    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        nav('/login');
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">
            <div className="max-w-6xl mx-auto">
                {/* Header with Logout */}
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-3xl font-bold text-white">⚙️ Admin Panel</h2>
                    <button
                        onClick={logout}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 transition rounded-lg text-sm font-medium"
                    >
                        Logout
                    </button>
                </div>

                {loading ? (
                    <p className="text-gray-400 text-center">Loading admin data...</p>
                ) : (
                    <>
                        {/* Users Section */}
                        <section className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6 mb-10">
                            <h3 className="text-2xl font-semibold mb-5 text-white border-b border-gray-700 pb-2">
                                👥 Users
                            </h3>

                            {users.length === 0 ? (
                                <p className="text-gray-400 text-center">No users found.</p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border border-gray-700 rounded-lg">
                                        <thead className="bg-gray-800 text-gray-300">
                                            <tr>
                                                <th className="px-4 py-2 text-left">Name</th>
                                                <th className="px-4 py-2 text-left">Email</th>
                                                <th className="px-4 py-2 text-left">Role</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((u) => (
                                                <tr
                                                    key={u._id}
                                                    className="border-b border-gray-700 hover:bg-gray-800 transition"
                                                >
                                                    <td className="px-4 py-2">{u.name}</td>
                                                    <td className="px-4 py-2 text-gray-300">{u.email}</td>
                                                    <td
                                                        className={`px-4 py-2 font-medium ${u.role === 'admin'
                                                            ? 'text-blue-400'
                                                            : 'text-gray-400'
                                                            }`}
                                                    >
                                                        {u.role}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </section>

                        {/* Exams Section */}
                        <section className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
                            <h3 className="text-2xl font-semibold mb-5 text-white border-b border-gray-700 pb-2">
                                🧾 All Exams
                            </h3>

                            {exams.length === 0 ? (
                                <p className="text-gray-400 text-center">No exams available.</p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm border border-gray-700 rounded-lg">
                                        <thead className="bg-gray-800 text-gray-300">
                                            <tr>
                                                <th className="px-4 py-2 text-left">Title</th>
                                                <th className="px-4 py-2 text-left">Subject</th>
                                                <th className="px-4 py-2 text-left">Date</th>
                                                <th className="px-4 py-2 text-left">Created By</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {exams.map((e) => (
                                                <tr
                                                    key={e._id}
                                                    className="border-b border-gray-700 hover:bg-gray-800 transition"
                                                >
                                                    <td className="px-4 py-2">{e.title}</td>
                                                    <td className="px-4 py-2 text-gray-300">{e.subject}</td>
                                                    <td className="px-4 py-2 text-gray-400">
                                                        {new Date(e.date).toLocaleString()}
                                                    </td>
                                                    <td className="px-4 py-2 text-gray-400">
                                                        {e.userId?.name || '—'}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </section>
                    </>
                )}
            </div>
        </div>
    );
};

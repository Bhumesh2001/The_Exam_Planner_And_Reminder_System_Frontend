import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Reminders() {
    const [exams, setExams] = useState([]);
    const [reminders, setReminders] = useState([]);
    const [form, setForm] = useState({ message: '', remindAt: '', examId: '' });
    const [loading, setLoading] = useState(true);

    async function loadReminders() {
        try {
            const res = await api.get('/reminders');
            setReminders(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadReminders();
        api.get('/exams').then(res => setExams(res.data)).catch(err => console.error(err));
    }, []);

    async function createReminder(e) {
        e.preventDefault();
        if (!form.message || !form.remindAt || !form.examId) return alert('All fields are required.');
        await api.post('/reminders', form);
        setForm({ message: '', remindAt: '', examId: '' });
        loadReminders();
    }

    async function deleteReminder(id) {
        await api.delete(`/reminders/${id}`);
        loadReminders();
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">⏰ Reminders</h2>

                {/* Create Form */}
                <form
                    onSubmit={createReminder}
                    className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6 mb-10"
                >
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Reminder message"
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                        <input
                            type="datetime-local"
                            value={form.remindAt}
                            onChange={(e) => setForm({ ...form, remindAt: e.target.value })}
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                        {/* Choose Exam Dropdown */}
                        <div className="mb-4">
                            <select
                                value={form.examId}
                                onChange={(e) => setForm({ ...form, examId: e.target.value })}
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-gray-200"
                            >
                                <option value="">Select Exam for Reminder</option>
                                {exams.map((exam) => (
                                    <option key={exam._id} value={exam._id}>
                                        {exam.title} — {exam.subject}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 bg-blue-600 hover:bg-blue-700 transition rounded-lg font-medium"
                    >
                        Add Reminder
                    </button>
                </form>

                {/* Reminders List */}
                <div className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
                    <h3 className="text-2xl font-semibold mb-5 text-white text-center">
                        📅 All Reminders
                    </h3>

                    {loading ? (
                        <p className="text-gray-400 text-center">Loading reminders...</p>
                    ) : reminders.length === 0 ? (
                        <p className="text-gray-400 text-center">No reminders found.</p>
                    ) : (
                        <ul className="divide-y divide-gray-700">
                            {reminders.map((r) => (
                                <li
                                    key={r._id}
                                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div>
                                        <span className="text-gray-200 font-medium">{r.message}</span>
                                        <p className="text-sm text-gray-400">
                                            {new Date(r.remindAt).toLocaleString()}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => deleteReminder(r._id)}
                                        className="mt-3 sm:mt-0 px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-sm transition"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

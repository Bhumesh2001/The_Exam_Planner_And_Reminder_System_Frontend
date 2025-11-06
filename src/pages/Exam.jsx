import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Exams() {
    const [exams, setExams] = useState([]);
    const [form, setForm] = useState({ title: '', date: '', subject: '', priority: 0 });
    const [loading, setLoading] = useState(false);

    async function load(sortBy = 'date') {
        setLoading(true);
        try {
            const resp = await api.get('/exams', { params: { sortBy } });
            setExams(resp.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { load('date'); }, []);

    async function create(e) {
        e.preventDefault();
        if (!form.title || !form.subject || !form.date) return alert('All fields are required.');
        await api.post('/exams', form);
        setForm({ title: '', date: '', subject: '', priority: 0 });
        load('date');
    }

    async function del(id) {
        await api.delete('/exams/' + id);
        load('date');
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-6 text-center text-white">📚 Exams</h2>

                {/* Create Form */}
                <form
                    onSubmit={create}
                    className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6 mb-8"
                >
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Title"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                            className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />

                        <input
                            type="datetime-local"
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                            className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />

                        <input
                            type="number"
                            placeholder="Priority"
                            value={form.priority}
                            onChange={(e) =>
                                setForm({ ...form, priority: parseInt(e.target.value || 0) })
                            }
                            className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium"
                    >
                        Add Exam
                    </button>
                </form>

                {/* Sorting Buttons */}
                <div className="flex gap-3 justify-center mb-8">
                    <button
                        onClick={() => load('date')}
                        className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 transition"
                    >
                        Sort by Date
                    </button>
                    <button
                        onClick={() => load('title')}
                        className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 transition"
                    >
                        Sort by Title
                    </button>
                    <button
                        onClick={() => load('priority')}
                        className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 transition"
                    >
                        Sort by Priority
                    </button>
                </div>

                {/* Exam List */}
                <div className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6">
                    <h3 className="text-2xl font-semibold mb-4 text-white text-center">Upcoming Exams</h3>

                    {loading ? (
                        <p className="text-gray-400 text-center">Loading exams...</p>
                    ) : exams.length === 0 ? (
                        <p className="text-gray-400 text-center">No exams found.</p>
                    ) : (
                        <ul className="divide-y divide-gray-700">
                            {exams.map((x) => (
                                <li
                                    key={x._id}
                                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div>
                                        <h4 className="font-semibold text-lg text-white">{x.title}</h4>
                                        <p className="text-gray-400 text-sm">
                                            {x.subject} • {new Date(x.date).toLocaleString()}
                                        </p>
                                        <p className="text-gray-500 text-sm">Priority: {x.priority}</p>
                                    </div>
                                    <button
                                        onClick={() => del(x._id)}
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

import React, { useEffect, useState } from 'react';
import api from '../services/api';

function NoteTree({ node, onDelete }) {
    return (
        <div className="ml-6 pl-4 border-l border-gray-700 mt-4">
            <div className="bg-gray-900/70 border border-gray-700 rounded-xl p-4 shadow-md">
                <h4 className="text-lg font-semibold text-white mb-1">{node.title}</h4>
                <p className="text-gray-400 text-sm mb-2 whitespace-pre-wrap">{node.content}</p>
                <button
                    onClick={() => onDelete(node.id)}
                    className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 rounded-lg transition"
                >
                    Delete
                </button>
            </div>

            {node.children?.length > 0 && (
                <div className="mt-3 space-y-3">
                    {node.children.map((child) => (
                        <NoteTree key={child.id} node={child} onDelete={onDelete} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default function Notes() {
    const [tree, setTree] = useState([]);
    const [form, setForm] = useState({ title: '', content: '', parentNote: '' });
    const [loading, setLoading] = useState(false);

    async function load() {
        setLoading(true);
        try {
            const resp = await api.get('/notes');
            setTree(resp.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function create(e) {
        e.preventDefault();
        if (!form.title || !form.content) return alert('Title and content are required.');
        await api.post('/notes', form);
        setForm({ title: '', content: '', parentNote: '' });
        load();
    }

    async function remove(id) {
        await api.delete('/notes/' + id);
        load();
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-6">📝 Notes</h2>

                {/* Create Note Form */}
                <form
                    onSubmit={create}
                    className="bg-gray-900/70 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl p-6 mb-8"
                >
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Title"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                        <input
                            type="text"
                            placeholder="Parent Note ID (optional)"
                            value={form.parentNote}
                            onChange={(e) => setForm({ ...form, parentNote: e.target.value })}
                            className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    <textarea
                        placeholder="Content"
                        value={form.content}
                        onChange={(e) => setForm({ ...form, content: e.target.value })}
                        rows={4}
                        className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4 resize-none"
                    />

                    <button
                        type="submit"
                        className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium"
                    >
                        Add Note
                    </button>
                </form>

                {/* Notes Tree */}
                <div className="bg-gray-900/70 border border-gray-700 rounded-2xl shadow-xl p-6">
                    <h3 className="text-2xl font-semibold mb-4 text-center">All Notes</h3>

                    {loading ? (
                        <p className="text-gray-400 text-center">Loading notes...</p>
                    ) : tree.length === 0 ? (
                        <p className="text-gray-400 text-center">No notes found.</p>
                    ) : (
                        <div className="space-y-4">
                            {tree.map((n) => (
                                <NoteTree key={n.id} node={n} onDelete={remove} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

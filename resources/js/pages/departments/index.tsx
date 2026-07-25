import { router } from '@inertiajs/react';
import { Building2, Edit, PlusCircle, Trash2 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';

interface Department {
    id: number;
    name: string;
    code: string | null;
    description: string | null;
    is_active: boolean;
    created_at: string;
}

interface Props {
    departments: Department[];
}

export default function DepartmentsIndex({ departments }: Props) {
    const handleDelete = (id: number, name: string) => {
        if (!confirm(`Are you sure you want to delete department "${name}"?`)) return;
        router.delete(`/departments/${id}`);
    };

    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/40 px-4 py-8 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md">
                            <Building2 className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
                            <p className="text-sm text-gray-500">{departments.length} department{departments.length !== 1 ? 's' : ''} registered</p>
                        </div>
                    </div>
                    <a
                        href="/departments/create"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg"
                    >
                        <PlusCircle className="h-4 w-4" />
                        Add Department
                    </a>
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    {departments.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                            <Building2 className="mb-3 h-12 w-12 opacity-30" />
                            <p className="text-lg font-medium">No departments yet</p>
                            <p className="mt-1 text-sm">Create your first department to get started.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-gray-100 bg-gray-50/60">
                                        <th className="px-6 py-4 font-semibold text-gray-600">#</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600">Name</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600">Code</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600">Description</th>
                                        <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                                        <th className="px-6 py-4 text-right font-semibold text-gray-600">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {departments.map((dept, idx) => (
                                        <tr key={dept.id} className="group transition hover:bg-blue-50/30">
                                            <td className="px-6 py-4 text-gray-400">{idx + 1}</td>
                                            <td className="px-6 py-4">
                                                <span className="font-semibold text-gray-900">{dept.name}</span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">{dept.code ?? '—'}</td>
                                            <td className="max-w-xs px-6 py-4 text-gray-500 truncate">{dept.description ?? '—'}</td>
                                            <td className="px-6 py-4">
                                                {dept.is_active ? (
                                                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                                                        Active
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-500 ring-1 ring-gray-200">
                                                        Inactive
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <a
                                                        href={`/departments/${dept.id}/edit`}
                                                        className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100"
                                                    >
                                                        <Edit className="h-3.5 w-3.5" />
                                                        Edit
                                                    </a>
                                                    <button
                                                        onClick={() => handleDelete(dept.id, dept.name)}
                                                        className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

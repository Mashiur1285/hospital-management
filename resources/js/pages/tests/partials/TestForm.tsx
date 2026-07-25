import { Link, useForm, usePage } from '@inertiajs/react';
import { Loader2, PlusCircle, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';

interface Department {
    id: number;
    name: string;
}

interface TestData {
    id?: number;
    name: string;
    short_name: string | null;
    department_id: number | null;
    category: string | null;
    description: string | null;
    sample_type: string | null;
    report_delivery_time: number | null;
    price: number;
    is_active: boolean;
}

interface Props {
    initialData?: TestData;
    submitUrl: string;
    method?: 'post' | 'put';
    departments: Department[];
}

const inputClasses =
    'w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100';

/* ─── Quick-Add Department Modal ────────────────────────────────────────── */
function QuickDepartmentModal({
    onClose,
    testId,
    redirectTo,
}: {
    onClose: () => void;
    testId?: number;
    redirectTo: string;
}) {
    const form = useForm({ name: '', code: '', description: '', is_active: true, redirect_to: redirectTo, test_id: testId ?? '' });
    const nameRef = useRef<HTMLInputElement>(null);

    useEffect(() => { nameRef.current?.focus(); }, []);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post('/departments', { preserveState: true, preserveScroll: true, onSuccess: onClose });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                    <h3 className="text-base font-semibold text-gray-900">Add New Department</h3>
                    <button onClick={onClose} className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600">
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <form onSubmit={submit} className="space-y-4 p-6">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Department Name <span className="text-red-500">*</span></label>
                        <input ref={nameRef} type="text" value={form.data.name} onChange={e => form.setData('name', e.target.value)} className={inputClasses} placeholder="e.g. Hematology, Radiology" />
                        {form.errors.name && <p className="mt-1 text-xs text-red-500">{form.errors.name}</p>}
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Short Code</label>
                        <input type="text" value={form.data.code} onChange={e => form.setData('code', e.target.value)} className={inputClasses} placeholder="e.g. HEM, RAD" />
                    </div>
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Description</label>
                        <textarea value={form.data.description} onChange={e => form.setData('description', e.target.value)} className={`${inputClasses} resize-none`} rows={2} placeholder="Optional..." />
                    </div>
                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button type="button" onClick={onClose} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50">Cancel</button>
                        <button type="submit" disabled={form.processing} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:from-cyan-600 hover:to-blue-700 disabled:opacity-60">
                            {form.processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlusCircle className="h-4 w-4" />}
                            Add Department
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

/* ─── Main TestForm ─────────────────────────────────────────────────────── */
export default function TestForm({ initialData, submitUrl, method = 'post', departments: initialDepartments }: Props) {
    const { props } = usePage<{ flash?: { newDepartment?: Department } }>();
    const [departments, setDepartments] = useState<Department[]>(initialDepartments);
    const [showDeptModal, setShowDeptModal] = useState(false);

    const { data, setData, post, put, processing, errors } = useForm({
        name: initialData?.name ?? '',
        short_name: initialData?.short_name ?? '',
        department_id: initialData?.department_id ?? (null as number | null),
        category: initialData?.category ?? '',
        description: initialData?.description ?? '',
        sample_type: initialData?.sample_type ?? '',
        report_delivery_time: initialData?.report_delivery_time ?? '',
        price: initialData?.price ?? 0,
        is_active: initialData?.is_active ?? true,
    });

    // Auto-select newly added department
    useEffect(() => {
        const nd = props.flash?.newDepartment;
        if (nd) {
            setDepartments(prev => prev.some(d => d.id === nd.id) ? prev : [...prev, nd].sort((a, b) => a.name.localeCompare(b.name)));
            setData('department_id', nd.id);
        }
    }, [props.flash?.newDepartment]);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (method === 'put') { put(submitUrl); return; }
        post(submitUrl);
    };

    const redirectTo = method === 'put' ? 'tests.edit' : 'tests';

    return (
        <>
            {showDeptModal && (
                <QuickDepartmentModal
                    onClose={() => setShowDeptModal(false)}
                    testId={initialData?.id}
                    redirectTo={redirectTo}
                />
            )}

            <form onSubmit={submit} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="grid gap-6 p-6 md:grid-cols-2 md:p-8">
                    {/* Test Name */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Test Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(event) => setData('name', event.target.value)}
                            className={inputClasses}
                            placeholder="Complete Blood Count"
                        />
                        {errors.name ? <p className="mt-1 text-xs text-red-500">{errors.name}</p> : null}
                    </div>

                    {/* Short Name */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Short Name</label>
                        <input
                            type="text"
                            value={data.short_name}
                            onChange={(event) => setData('short_name', event.target.value)}
                            className={inputClasses}
                            placeholder="CBC"
                        />
                        {errors.short_name ? <p className="mt-1 text-xs text-red-500">{errors.short_name}</p> : null}
                    </div>

                    {/* Department */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Department</label>
                        <div className="flex items-center gap-2">
                            <select
                                value={data.department_id ?? ''}
                                onChange={(e) => setData('department_id', e.target.value ? Number(e.target.value) : null)}
                                className={`${inputClasses} flex-1`}
                            >
                                <option value="">— Select Department —</option>
                                {departments.map(dept => (
                                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                                ))}
                            </select>
                            <button
                                type="button"
                                title="Add new department"
                                onClick={() => setShowDeptModal(true)}
                                className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-cyan-200 bg-cyan-50 text-cyan-600 transition hover:bg-cyan-100 hover:text-cyan-700"
                            >
                                <PlusCircle className="h-5 w-5" />
                            </button>
                        </div>
                        {errors.department_id ? <p className="mt-1 text-xs text-red-500">{errors.department_id}</p> : null}
                    </div>

                    {/* Category */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Category</label>
                        <input
                            type="text"
                            value={data.category}
                            onChange={(event) => setData('category', event.target.value)}
                            className={inputClasses}
                            placeholder="Hematology"
                        />
                        {errors.category ? <p className="mt-1 text-xs text-red-500">{errors.category}</p> : null}
                    </div>

                    {/* Sample Type */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Sample Type</label>
                        <input
                            type="text"
                            value={data.sample_type}
                            onChange={(event) => setData('sample_type', event.target.value)}
                            className={inputClasses}
                            placeholder="Blood"
                        />
                        {errors.sample_type ? <p className="mt-1 text-xs text-red-500">{errors.sample_type}</p> : null}
                    </div>

                    {/* Report Delivery Time */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Report Delivery Time (hours)</label>
                        <input
                            type="number"
                            min="0"
                            value={data.report_delivery_time}
                            onChange={(event) => setData('report_delivery_time', event.target.value)}
                            className={inputClasses}
                            placeholder="24"
                        />
                        {errors.report_delivery_time ? <p className="mt-1 text-xs text-red-500">{errors.report_delivery_time}</p> : null}
                    </div>

                    {/* Price */}
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Price <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={data.price}
                            onChange={(event) => setData('price', Number(event.target.value || 0))}
                            className={inputClasses}
                            placeholder="500"
                        />
                        {errors.price ? <p className="mt-1 text-xs text-red-500">{errors.price}</p> : null}
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            value={data.description}
                            onChange={(event) => setData('description', event.target.value)}
                            className={`${inputClasses} min-h-28 resize-y`}
                            placeholder="Optional description"
                        />
                        {errors.description ? <p className="mt-1 text-xs text-red-500">{errors.description}</p> : null}
                    </div>

                    {/* Active */}
                    <div className="md:col-span-2">
                        <label className="inline-flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(event) => setData('is_active', event.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm font-medium text-gray-700">Active test</span>
                        </label>
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 px-6 py-5 md:px-8">
                    <Link
                        href="/tests"
                        className="rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-60"
                    >
                        {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                        {method === 'put' ? 'Update Test' : 'Create Test'}
                    </button>
                </div>
            </form>
        </>
    );
}

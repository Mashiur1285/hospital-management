import { useForm } from '@inertiajs/react';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import type { FormEvent } from 'react';

interface Department {
    id?: number;
    name: string;
    code: string | null;
    description: string | null;
    is_active: boolean;
}

interface Props {
    initialData?: Department;
    submitUrl: string;
    method?: 'post' | 'put';
    onSuccess?: () => void;
}

const inputClasses =
    'w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100';

export default function DepartmentForm({ initialData, submitUrl, method = 'post', onSuccess }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: initialData?.name ?? '',
        code: initialData?.code ?? '',
        description: initialData?.description ?? '',
        is_active: initialData?.is_active ?? true,
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (method === 'put') {
            put(submitUrl, { onSuccess });
            return;
        }
        post(submitUrl, { onSuccess });
    };

    return (
        <form onSubmit={submit} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="grid gap-6 p-6 md:grid-cols-2 md:p-8">
                {/* Name */}
                <div className="md:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Department Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="department-name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className={inputClasses}
                        placeholder="e.g. Pathology, Radiology, Hematology"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                {/* Code */}
                <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Short Code</label>
                    <input
                        type="text"
                        id="department-code"
                        value={data.code ?? ''}
                        onChange={(e) => setData('code', e.target.value)}
                        className={inputClasses}
                        placeholder="e.g. PATH, RAD"
                    />
                    {errors.code && <p className="mt-1 text-xs text-red-500">{errors.code}</p>}
                </div>

                {/* Status */}
                <div className="flex items-center gap-3 pt-6">
                    <button
                        type="button"
                        id="department-status-toggle"
                        onClick={() => setData('is_active', !data.is_active)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${data.is_active ? 'bg-emerald-500' : 'bg-gray-300'}`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform ${data.is_active ? 'translate-x-6' : 'translate-x-1'}`}
                        />
                    </button>
                    <span className="text-sm font-medium text-gray-700">{data.is_active ? 'Active' : 'Inactive'}</span>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        id="department-description"
                        value={data.description ?? ''}
                        onChange={(e) => setData('description', e.target.value)}
                        className={`${inputClasses} resize-none`}
                        rows={3}
                        placeholder="Optional notes about this department..."
                    />
                    {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50/60 px-6 py-4 md:px-8">
                <a
                    href="/departments"
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </a>
                <button
                    type="submit"
                    id="department-submit"
                    disabled={processing}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-cyan-600 hover:to-blue-700 disabled:opacity-60"
                >
                    {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save Department
                </button>
            </div>
        </form>
    );
}

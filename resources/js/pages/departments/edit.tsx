import { Building2 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import DepartmentForm from './partials/DepartmentForm';

interface Department {
    id: number;
    name: string;
    code: string | null;
    description: string | null;
    is_active: boolean;
}

interface Props {
    department: Department;
}

export default function DepartmentsEdit({ department }: Props) {
    return (
        <AppLayout>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/40 px-4 py-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md">
                            <Building2 className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">Edit Department</h1>
                            <p className="text-sm text-gray-500">Update "{department.name}"</p>
                        </div>
                    </div>
                    <DepartmentForm
                        initialData={department}
                        submitUrl={`/departments/${department.id}`}
                        method="put"
                    />
                </div>
            </div>
        </AppLayout>
    );
}

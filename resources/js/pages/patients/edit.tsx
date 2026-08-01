import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import PatientForm from './partials/PatientForm';

interface EnumCase {
    name: string;
    value: string;
}

interface Patient {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    gender: string;
    blood_group: string;
    date_of_birth: string;
    address: string;
    guardian_id?: number;
    relation?: string;
    patient_category: string;
    nid_number?: string;
    salutation?: string;
}

interface Props {
    patient: Patient;
    genders: EnumCase[];
    bloodGroups: EnumCase[];
}

export default function EditPatient({ patient, genders, bloodGroups }: Props) {
    return (
        <AppLayout>
            <Head title="Edit Patient" />

            <div className="px-6 py-8 max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Edit Patient</h1>
                    <p className="text-sm text-gray-500 mt-1">Update the information for {patient.first_name} {patient.last_name}</p>
                </div>

                <PatientForm
                    genders={genders}
                    bloodGroups={bloodGroups}
                    initialData={patient}
                    submitUrl={`/patients/${patient.id}`}
                    method="put"
                />
            </div>
        </AppLayout>
    );
}

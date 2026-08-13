<?php

namespace App\Http\Controllers;

use App\Enums\BloodGroup;
use App\Enums\Gender;
use App\Http\Requests\Patient\StorePatientRequest;
use App\Http\Requests\Patient\UpdatePatientRequest;
use App\Models\Patient;
use App\Models\DraftPatient;
use App\Services\PatientService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PatientController extends Controller
{
    public function __construct(private PatientService $patientService) {}

    public function index(Request $request): Response
    {
        $search = $request->input('search');

        return Inertia::render('patients/index', [
           'patients' => $this->patientService->list($search),
           'drafts'   => DraftPatient::latest()->get(),
           'search'   => $search,
        ]);
    }

    public function create(Request $request): Response
    {
        $draft = null;
        if ($request->has('draft_id')) {
            $draft = DraftPatient::find($request->draft_id);
        }

        return Inertia::render('patients/create', [
            'draft'       => $draft,
            'genders'     => collect(Gender::cases())->map(fn($g) => ['name' => $g->label(), 'value' => $g->value]),
            'bloodGroups' => collect(BloodGroup::cases())->map(fn($bg) => ['name' => $bg->value, 'value' => $bg->value]),
        ]);
    }

    public function store(StorePatientRequest $request)
    {

        $data = $request->validated();

        $data['created_by'] = auth()->id();

        // patient_category is NOT NULL (default 'regular'); an empty field arrives
        // as null after ConvertEmptyStringsToNull, so fall back to the default.
        if (empty($data['patient_category'])) {
            $data['patient_category'] = 'regular';
        }

        $patient = $this->patientService->create($data);

        // If a draft was converted, delete it
        if ($request->filled('draft_id')) {
            DraftPatient::where('id', $request->draft_id)->delete();
        }

        // Quick-created from the billing desk: bounce back and auto-select it.
        if ($request->input('redirect_to') === 'bills') {
            return redirect()->route('bills.create')->with('newPatient', [
                'id'               => $patient->id,
                'first_name'       => $patient->first_name,
                'last_name'        => $patient->last_name,
                'phone'            => $patient->phone,
                'gender'           => $patient->gender?->value,
                'address'          => $patient->address,
                'patient_category' => $patient->patient_category,
            ]);
        }

        return redirect()->route('patients.index')
            ->with('success', 'Patient created successfully');
    }

    public function edit(Patient $patient): Response
    {
        return Inertia::render('patients/edit', [
            'patient'     => $patient,
            'genders'     => collect(Gender::cases())->map(fn($g) => ['name' => $g->label(), 'value' => $g->value]),
            'bloodGroups' => collect(BloodGroup::cases())->map(fn($bg) => ['name' => $bg->value, 'value' => $bg->value]),
        ]);
    }

    public function update(UpdatePatientRequest $request, Patient $patient)
    {
        $this->patientService->update($patient, $request->validated());

        return redirect()->route('patients.index')
            ->with('success', 'Patient updated successfully');
    }

    public function updateStatus(Request $request, Patient $patient)
    {
        $validated = $request->validate([
            'is_active' => ['required', 'boolean'],
        ]);

        $patient->update([
            'is_active' => $validated['is_active'],
        ]);

        return back()->with('success', 'Patient status updated successfully');
    }

    public function destroy(Patient $patient)
    {
        $this->patientService->delete($patient);

        return back()->with('success', 'Patient deleted successfully');
    }

    /**
     * Show the specified patient.
     *
     * For now redirect to the edit page until a dedicated "show" page is implemented.
     */
    public function show(Patient $patient)
    {
        return Inertia::render('patients/edit', [
            'patient'     => $patient,
            'genders'     => collect(Gender::cases())->map(fn($g) => ['name' => $g->label(), 'value' => $g->value]),
            'bloodGroups' => collect(BloodGroup::cases())->map(fn($bg) => ['name' => $bg->value, 'value' => $bg->value]),
        ]);
    }
}

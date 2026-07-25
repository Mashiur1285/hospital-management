<?php

namespace App\Http\Controllers;

use App\Http\Requests\Department\StoreDepartmentRequest;
use App\Http\Requests\Department\UpdateDepartmentRequest;
use App\Models\Department;
use Inertia\Inertia;

class DepartmentController extends Controller
{
    public function index()
    {
        $departments = Department::orderBy('name')->get();

        return Inertia::render('departments/index', [
            'departments' => $departments,
        ]);
    }

    public function create()
    {
        return Inertia::render('departments/create');
    }

    public function store(StoreDepartmentRequest $request)
    {
        $department = Department::create([
            'name'        => $request->name,
            'code'        => $request->code,
            'description' => $request->description,
            'is_active'   => $request->boolean('is_active', true),
        ]);

        // Support quick-add from test form modal
        if ($request->input('redirect_to') === 'tests') {
            return redirect()->route('tests.create')->with('newDepartment', [
                'id'   => $department->id,
                'name' => $department->name,
            ]);
        }

        // Support quick-add from test edit modal
        if ($request->input('redirect_to') === 'tests.edit') {
            $testId = $request->input('test_id');
            return redirect()->route('tests.edit', $testId)->with('newDepartment', [
                'id'   => $department->id,
                'name' => $department->name,
            ]);
        }

        // Support quick-add from bills create modal
        if ($request->input('redirect_to') === 'bills') {
            return redirect()->route('bills.create')->with('newDepartment', [
                'id'   => $department->id,
                'name' => $department->name,
            ]);
        }

        return redirect()->route('departments.index')->with('success', 'Department created successfully.');
    }

    public function edit(Department $department)
    {
        return Inertia::render('departments/edit', [
            'department' => $department,
        ]);
    }

    public function update(UpdateDepartmentRequest $request, Department $department)
    {
        $department->update([
            'name'        => $request->name,
            'code'        => $request->code,
            'description' => $request->description,
            'is_active'   => $request->boolean('is_active', true),
        ]);

        return redirect()->route('departments.index')->with('success', 'Department updated successfully.');
    }

    public function destroy(Department $department)
    {
        $department->delete();

        return redirect()->route('departments.index')->with('success', 'Department deleted successfully.');
    }
}

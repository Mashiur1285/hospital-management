<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(private DashboardService $dashboard) {}

    public function index(Request $request): Response
    {
        // The Sales & Collection Summary tile follows a period toggle (defaults to today).
        // Use mutable Illuminate Carbon everywhere (the app's now() is immutable).
        $period = in_array($request->input('period'), ['today', 'yesterday', 'month'], true)
            ? $request->input('period')
            : 'today';

        [$start, $end] = match ($period) {
            'yesterday' => [Carbon::yesterday()->startOfDay(), Carbon::yesterday()->endOfDay()],
            'month'     => [Carbon::now()->startOfMonth(), Carbon::now()],
            default     => [Carbon::now()->startOfDay(), Carbon::now()],
        };

        $todayStart = Carbon::now()->startOfDay();
        $monthStart = Carbon::now()->startOfMonth();
        $chartStart = Carbon::now()->subDays(13)->startOfDay();

        return Inertia::render('dashboard', [
            'period'        => $period,
            'summary'       => $this->dashboard->salesSummary($start, $end),
            'todaySummary'  => $this->dashboard->salesSummary($todayStart, Carbon::now()),
            'salesActivity' => $this->dashboard->salesActivity($chartStart, Carbon::now()),
            'doctorReferences' => $this->dashboard->doctorReferences($start, $end),
            'patientSummary' => $this->dashboard->patientSummary(),
            'testsSummary'  => $this->dashboard->testsSummary($monthStart, Carbon::now()),
            'recentBills'   => $this->dashboard->recentBills(),
            'filters' => [
                'start_date' => $start->toDateString(),
                'end_date'   => $end->toDateString(),
            ],
        ]);
    }
}

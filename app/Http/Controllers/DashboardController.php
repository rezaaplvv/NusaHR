<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $roleCounts = [
            'total' => User::count(),
            'active' => User::where('is_active', true)->count(),
            'inactive' => User::where('is_active', false)->count(),
            'hrd' => User::where('role', User::ROLE_HRD)->count(),
            'manager' => User::where('role', User::ROLE_MANAGER)->count(),
            'employee' => User::where('role', User::ROLE_EMPLOYEE)->count(),
        ];

        $recentUsers = $user->hasRole(User::ROLE_HRD)
            ? User::query()
                ->latest()
                ->take(5)
                ->get(['id', 'name', 'email', 'role', 'is_active', 'created_at'])
                ->map(fn (User $u) => [
                    'id' => $u->id,
                    'name' => $u->name,
                    'email' => $u->email,
                    'role' => $u->role,
                    'role_label' => $u->roleLabel(),
                    'is_active' => $u->is_active,
                    'created_at' => $u->created_at?->format('d M Y'),
                ])
            : [];

        return Inertia::render('Dashboard', [
            'stats' => $roleCounts,
            'recentUsers' => $recentUsers,
            'serverTime' => now()->setTimezone('Asia/Jakarta')->toIso8601String(),
        ]);
    }
}

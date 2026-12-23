<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $accounts = [
            [
                'name' => 'Rina Kartika',
                'email' => 'hrd@nusahr.test',
                'role' => User::ROLE_HRD,
            ],
            [
                'name' => 'Hendra Wijaya',
                'email' => 'manager.it@nusahr.test',
                'role' => User::ROLE_MANAGER,
            ],
            [
                'name' => 'Dian Pratiwi',
                'email' => 'manager.ops@nusahr.test',
                'role' => User::ROLE_MANAGER,
            ],
            [
                'name' => 'Budi Santoso',
                'email' => 'budi@nusahr.test',
                'role' => User::ROLE_EMPLOYEE,
            ],
            [
                'name' => 'Siti Rahmawati',
                'email' => 'siti@nusahr.test',
                'role' => User::ROLE_EMPLOYEE,
            ],
            [
                'name' => 'Fajar Nugroho',
                'email' => 'fajar@nusahr.test',
                'role' => User::ROLE_EMPLOYEE,
            ],
        ];

        foreach ($accounts as $account) {
            User::updateOrCreate(
                ['email' => $account['email']],
                [
                    'name' => $account['name'],
                    'password' => Hash::make('password'),
                    'role' => $account['role'],
                    'is_active' => true,
                    'email_verified_at' => now(),
                ]
            );
        }
    }
}

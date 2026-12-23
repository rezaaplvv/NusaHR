<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PhaseOneAuthAndRbacTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_to_login_from_root_and_dashboard(): void
    {
        $this->get('/')->assertRedirect('/login');
        $this->get('/dashboard')->assertRedirect('/login');
        $this->get('/login')->assertOk();
    }

    public function test_user_can_login_and_logout(): void
    {
        $user = User::factory()->create([
            'email' => 'hrd@nusahr.test',
            'password' => Hash::make('password'),
            'role' => User::ROLE_HRD,
            'is_active' => true,
        ]);

        $this->post('/login', [
            'email' => 'hrd@nusahr.test',
            'password' => 'password',
        ])->assertRedirect('/dashboard');

        $this->assertAuthenticatedAs($user);

        $this->post('/logout')->assertRedirect('/login');
        $this->assertGuest();
    }

    public function test_inactive_user_cannot_login(): void
    {
        User::factory()->create([
            'email' => 'inactive@nusahr.test',
            'password' => Hash::make('password'),
            'role' => User::ROLE_EMPLOYEE,
            'is_active' => false,
        ]);

        $this->post('/login', [
            'email' => 'inactive@nusahr.test',
            'password' => 'password',
        ])->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_rbac_restricts_users_management_to_hrd_only(): void
    {
        $hrd = User::factory()->create(['role' => User::ROLE_HRD, 'is_active' => true]);
        $manager = User::factory()->create(['role' => User::ROLE_MANAGER, 'is_active' => true]);
        $employee = User::factory()->create(['role' => User::ROLE_EMPLOYEE, 'is_active' => true]);

        $this->actingAs($hrd)->get('/users')->assertOk();
        $this->actingAs($manager)->get('/users')->assertStatus(403);
        $this->actingAs($employee)->get('/users')->assertStatus(403);
    }

    public function test_hrd_can_create_update_and_toggle_users(): void
    {
        $hrd = User::factory()->create(['role' => User::ROLE_HRD, 'is_active' => true]);

        $this->actingAs($hrd)->post('/users', [
            'name' => 'Andi Pratama',
            'email' => 'andi@nusahr.test',
            'role' => User::ROLE_MANAGER,
            'password' => 'secret123',
        ])->assertRedirect();

        $created = User::where('email', 'andi@nusahr.test')->firstOrFail();
        $this->assertEquals(User::ROLE_MANAGER, $created->role);
        $this->assertTrue($created->is_active);

        $this->actingAs($hrd)->patch("/users/{$created->id}/toggle-active")
            ->assertRedirect();

        $this->assertFalse($created->fresh()->is_active);
    }

    public function test_user_can_update_profile_and_password(): void
    {
        $employee = User::factory()->create([
            'name' => 'Budi Lama',
            'email' => 'budi@nusahr.test',
            'password' => Hash::make('password'),
            'role' => User::ROLE_EMPLOYEE,
            'is_active' => true,
        ]);

        $this->actingAs($employee)->put('/account/profile', [
            'name' => 'Budi Baru',
            'email' => 'budi@nusahr.test',
        ])->assertRedirect();

        $this->assertEquals('Budi Baru', $employee->fresh()->name);

        $this->actingAs($employee)->put('/account/password', [
            'current_password' => 'password',
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ])->assertRedirect();

        $this->assertTrue(Hash::check('newpassword123', $employee->fresh()->password));
    }
}

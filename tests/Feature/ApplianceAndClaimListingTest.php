<?php

namespace Tests\Feature;

use App\Models\Customer;
use App\Models\User;
use App\Services\WarrantyService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ApplianceAndClaimListingTest extends TestCase
{
    use RefreshDatabase;

    public function test_appliance_index_returns_an_empty_single_page_collection_when_no_appliances_exist(): void
    {
        $this->actingAs(User::factory()->create());

        $this->get('/appliances')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('appliances/index')
                ->where('appliances.data', [])
                ->where('appliances.last_page', 1));
    }

    public function test_appliance_index_includes_the_fields_used_by_the_page(): void
    {
        $this->actingAs(User::factory()->create());
        $customer = Customer::create(['name' => 'Jamie Rivera', 'phone' => '555-0100']);
        $appliance = $customer->appliances()->create([
            'appliance_type' => 'Refrigerator',
            'model_number' => 'MODEL-100',
            'serial_number' => 'SERIAL-100',
            'purchase_date' => '2025-01-15',
        ]);
        $appliance->warrantyPolicy()->create(['warranty_expiry' => '2027-01-15']);

        $this->get('/appliances')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('appliances/index')
                ->where('appliances.data.0.appliance_type', 'Refrigerator')
                ->where('appliances.data.0.customer.name', 'Jamie Rivera')
                ->where('appliances.data.0.customer.phone', '555-0100')
                ->where('appliances.data.0.warranty_policy.warranty_expiry', fn ($value) => Carbon::parse($value)->timezone(config('app.timezone'))->toDateString() === '2027-01-15'));
    }

    public function test_appliance_index_filters_by_customer_and_purchase_date_but_keeps_global_counts(): void
    {
        $this->actingAs(User::factory()->create());
        $customer = Customer::create(['name' => 'Jamie Rivera', 'phone' => '555-0103']);

        $majorAppliance = $customer->appliances()->create([
            'appliance_type' => 'Major appliances',
            'model_number' => 'MODEL-101',
            'serial_number' => 'SERIAL-101',
            'purchase_date' => '2025-01-15',
        ]);
        $majorAppliance->warrantyPolicy()->create(['warranty_expiry' => '2027-01-15']);

        $smallAppliance = $customer->appliances()->create([
            'appliance_type' => 'Small appliances',
            'model_number' => 'MODEL-102',
            'serial_number' => 'SERIAL-102',
            'purchase_date' => '2026-02-15',
        ]);
        $smallAppliance->warrantyPolicy()->create(['warranty_expiry' => '2028-02-15']);

        $this->get('/appliances?search=Jamie%20Rivera&purchase_date_from=2025-01-01&purchase_date_to=2025-12-31')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('appliances/index')
                ->where('appliances.total', 1)
                ->where('appliances.data.0.serial_number', 'SERIAL-101')
                ->where('stats.registered', 2)
                ->where('stats.major', 1)
                ->where('stats.small', 1)
                ->where('stats.electronic', 0)
                ->where('filters.search', 'Jamie Rivera'));
    }

    public function test_appliance_index_rejects_a_purchase_date_range_with_an_earlier_end_date(): void
    {
        $this->actingAs(User::factory()->create());

        $this->get('/appliances?purchase_date_from=2025-12-31&purchase_date_to=2025-01-01')
            ->assertRedirect()
            ->assertSessionHasErrors('purchase_date_to');
    }

    public function test_claim_index_prompts_to_register_an_appliance_when_none_exist(): void
    {
        $this->actingAs(User::factory()->create());

        $this->get('/warranty-claims')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('warranty-claims/index')
                ->where('hasAppliances', false)
                ->where('claims.data', [])
                ->where('claims.last_page', 1));
    }

    public function test_claim_index_includes_the_related_fields_used_by_the_page(): void
    {
        $this->actingAs(User::factory()->create());
        $customer = Customer::create(['name' => 'Jamie Rivera', 'phone' => '555-0101']);
        $appliance = $customer->appliances()->create([
            'appliance_type' => 'Refrigerator',
            'model_number' => 'MODEL-200',
            'serial_number' => 'SERIAL-200',
            'purchase_date' => '2025-01-15',
        ]);
        $policy = $appliance->warrantyPolicy()->create(['warranty_expiry' => '2027-01-15']);
        $claim = $policy->claims()->create([
            'claim_date' => '2026-01-15',
            'defect_description' => 'Cooling issue',
            'claim_status' => 'approved',
        ]);
        $claim->payout()->create(['approved_amount' => '125.00']);

        $this->get('/warranty-claims')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('warranty-claims/index')
                ->where('claims.data.0.warranty_policy.appliance.customer.name', 'Jamie Rivera')
                ->where('claims.data.0.warranty_policy.appliance.appliance_type', 'Refrigerator')
                ->where('claims.data.0.warranty_policy.appliance.serial_number', 'SERIAL-200')
                ->where('claims.data.0.payout.approved_amount', '125.00'));
    }

    public function test_claim_creation_only_receives_appliance_fields_used_in_the_form(): void
    {
        $this->actingAs(User::factory()->create());
        $customer = Customer::create(['name' => 'Jamie Rivera', 'phone' => '555-0102']);
        $customer->appliances()->create([
            'appliance_type' => 'Washer',
            'model_number' => 'MODEL-300',
            'serial_number' => 'SERIAL-300',
            'purchase_date' => '2025-01-15',
        ]);

        $this->get('/warranty-claims/create')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('warranty-claims/create')
                ->where('appliances.0.customer.name', 'Jamie Rivera')
                ->where('appliances.0.appliance_type', 'Washer')
                ->where('appliances.0.serial_number', 'SERIAL-300'));
    }

    public function test_appliance_edit_page_and_delete_endpoint_remove_the_appliance(): void
    {
        $this->actingAs(User::factory()->create());
        $appliance = app(WarrantyService::class)->createAppliance([
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0104',
            'appliance_type' => 'Major appliances',
            'model_number' => '4001',
            'serial_number' => 'SN-400',
            'purchase_date' => '2025-01-15',
            'warranty_expiry' => '2027-01-15',
        ]);

        $this->get("/appliances/{$appliance->id}/edit")
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('appliances/edit')
                ->where('appliance.id', $appliance->id));

        $this->delete("/appliances/{$appliance->id}")
            ->assertRedirect('/appliances');

        $this->assertDatabaseMissing('appliances', ['id' => $appliance->id]);
    }

    public function test_claim_edit_page_and_delete_endpoint_remove_the_claim(): void
    {
        $this->actingAs(User::factory()->create());
        $appliance = app(WarrantyService::class)->createAppliance([
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0105',
            'appliance_type' => 'Small appliances',
            'model_number' => '5001',
            'serial_number' => 'SN-500',
            'purchase_date' => '2025-01-15',
            'warranty_expiry' => '2027-01-15',
        ]);
        $claim = app(WarrantyService::class)->createClaim([
            'appliance_id' => $appliance->id,
            'claim_date' => '2026-01-15',
            'defect_description' => 'Power issue',
            'claim_status' => 'pending',
        ]);

        $this->get("/warranty-claims/{$claim->id}/edit")
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('warranty-claims/edit')
                ->where('claim.id', $claim->id));

        $this->delete("/warranty-claims/{$claim->id}")
            ->assertRedirect('/warranty-claims');

        $this->assertDatabaseMissing('warranty_claims', ['id' => $claim->id]);
    }
}

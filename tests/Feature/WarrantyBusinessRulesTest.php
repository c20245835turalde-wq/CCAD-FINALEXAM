<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\WarrantyClaim;
use App\Services\WarrantyService;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WarrantyBusinessRulesTest extends TestCase
{
    use RefreshDatabase;

    public function test_same_customer_can_register_multiple_appliances_with_sanitized_input(): void
    {
        $this->actingAs(User::factory()->create());

        $applianceData = [
            'customer_name' => ' <b>Jamie Rivera</b> ',
            'customer_phone' => '+1 (555) 010-1000',
            'appliance_type' => ' <b>Major appliances</b> ',
            'model_number' => ' 1001 ',
            'serial_number' => ' sn-100 ',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ];

        $this->post('/appliances', $applianceData)->assertRedirect('/appliances');
        $applianceData['appliance_type'] = 'Small appliances';
        $applianceData['model_number'] = '1002';
        $applianceData['serial_number'] = 'sn-101';
        $this->post('/appliances', $applianceData)->assertRedirect('/appliances');

        $this->assertDatabaseCount('customers', 1);
        $this->assertDatabaseCount('appliances', 2);
        $this->assertDatabaseHas('appliances', [
            'model_number' => '1001',
            'serial_number' => 'SN-100',
        ]);
        $this->assertDatabaseHas('appliances', [
            'model_number' => '1002',
            'serial_number' => 'SN-101',
        ]);
        $this->assertDatabaseHas('customers', [
            'name' => 'Jamie Rivera',
            'phone' => '+15550101000',
        ]);
        $this->assertDatabaseHas('appliances', [
            'appliance_type' => 'Major appliances',
            'serial_number' => 'SN-100',
        ]);
    }

    public function test_appliance_registration_rejects_an_unsupported_appliance_type(): void
    {
        $this->actingAs(User::factory()->create());

        $this->post('/appliances', [
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0100',
            'appliance_type' => 'Refrigerator',
            'model_number' => '1001',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ])
            ->assertSessionHasErrors('appliance_type');

        $this->assertDatabaseCount('appliances', 0);
    }

    public function test_appliance_registration_rejects_letters_in_the_model_number(): void
    {
        $this->actingAs(User::factory()->create());

        $this->post('/appliances', [
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0100',
            'appliance_type' => 'Major appliances',
            'model_number' => 'RF-100',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ])
            ->assertSessionHasErrors('model_number');

        $this->assertDatabaseCount('appliances', 0);
    }

    public function test_appliance_registration_rejects_letters_in_the_phone_number(): void
    {
        $this->actingAs(User::factory()->create());

        $this->post('/appliances', [
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-CALL-NOW',
            'appliance_type' => 'Major appliances',
            'model_number' => '1001',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ])
            ->assertSessionHasErrors('customer_phone');

        $this->assertDatabaseCount('appliances', 0);
    }

    public function test_appliance_update_accepts_its_existing_customer_phone_and_serial_number(): void
    {
        $this->actingAs(User::factory()->create());
        $appliance = app(WarrantyService::class)->createAppliance([
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0100',
            'appliance_type' => 'Major appliances',
            'model_number' => '1001',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ]);

        $this->patch("/appliances/{$appliance->id}", [
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0100',
            'appliance_type' => 'Major appliances',
            'model_number' => '1001',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ])->assertRedirect('/appliances');
    }

    public function test_claim_description_is_trimmed_and_html_is_removed_before_persistence(): void
    {
        $this->actingAs(User::factory()->create());
        $appliance = app(WarrantyService::class)->createAppliance([
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0100',
            'appliance_type' => 'Major appliances',
            'model_number' => 'MODEL-RF1',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subDays(10)->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ]);

        $this->post('/warranty-claims', [
            'appliance_id' => $appliance->id,
            'claim_date' => today()->toDateString(),
            'defect_description' => ' <b>Cooling issue</b> ',
            'claim_status' => 'pending',
        ])->assertRedirect('/warranty-claims');

        $this->assertDatabaseHas('warranty_claims', [
            'defect_description' => 'Cooling issue',
            'claim_status' => 'pending',
        ]);
    }

    public function test_appliance_form_rejects_phone_numbers_with_non_phone_characters(): void
    {
        $this->actingAs(User::factory()->create());

        $this->post('/appliances', [
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-01AB',
            'appliance_type' => 'Refrigerator',
            'model_number' => 'model-rf1',
            'serial_number' => 'sn-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ])->assertSessionHasErrors('customer_phone');

        $this->assertDatabaseCount('customers', 0);
    }

    public function test_claim_form_trims_and_strips_markup_from_the_defect_description(): void
    {
        $this->actingAs(User::factory()->create());
        $appliance = app(WarrantyService::class)->createAppliance([
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0100',
            'appliance_type' => 'Refrigerator',
            'model_number' => 'MODEL-RF1',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ]);

        $this->post('/warranty-claims', [
            'appliance_id' => $appliance->id,
            'claim_date' => today()->toDateString(),
            'defect_description' => ' <p>Cooling issue</p> ',
            'claim_status' => ' PENDING ',
        ])->assertRedirect('/warranty-claims');

        $this->assertDatabaseHas('warranty_claims', [
            'defect_description' => 'Cooling issue',
            'claim_status' => 'pending',
        ]);
    }

    public function test_appliance_update_works_with_selected_relationship_columns(): void
    {
        $service = app(WarrantyService::class);
        $appliance = $service->createAppliance([
            'customer_name' => 'Jamie Rivera',
            'customer_phone' => '555-0100',
            'appliance_type' => 'Refrigerator',
            'model_number' => 'MODEL-RF1',
            'serial_number' => 'SN-100',
            'purchase_date' => today()->subYear()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ]);

        $updated = $service->updateAppliance($appliance, [
            'customer_name' => 'Jamie Rivera Updated',
            'customer_phone' => '555-0101',
            'appliance_type' => 'Refrigerator',
            'model_number' => 'model-rf2',
            'serial_number' => 'sn-100-updated',
            'purchase_date' => today()->subMonths(6)->toDateString(),
            'warranty_expiry' => today()->addMonths(18)->toDateString(),
        ]);

        $this->assertSame('MODEL-RF2', $updated->model_number);
        $this->assertSame('SN-100-UPDATED', $updated->serial_number);
        $this->assertSame('Jamie Rivera Updated', $updated->customer->name);
        $this->assertSame('5550101', $updated->customer->phone);
        $this->assertSame(today()->addMonths(18)->toDateString(), $updated->warrantyPolicy->warranty_expiry->toDateString());
    }

    public function test_claims_outside_the_policy_dates_are_rejected_and_expiry_date_is_included(): void
    {
        $service = app(WarrantyService::class);
        $data = [
            'customer_name' => 'Alex Morgan',
            'customer_phone' => '555-0101',
            'appliance_type' => 'Dishwasher',
            'model_number' => 'dw-200',
            'serial_number' => 'dw-200-serial',
            'purchase_date' => today()->subDays(10)->toDateString(),
            'warranty_expiry' => today()->toDateString(),
        ];
        $appliance = $service->createAppliance($data);

        $onExpiryDate = $service->createClaim([
            'appliance_id' => $appliance->id,
            'claim_date' => today()->toDateString(),
            'defect_description' => 'Claim filed on the final covered day',
            'claim_status' => 'pending',
        ]);
        $afterExpiry = $service->createClaim([
            'appliance_id' => $appliance->id,
            'claim_date' => today()->addDay()->toDateString(),
            'defect_description' => 'Claim filed after coverage ended',
            'claim_status' => 'approved',
            'approved_amount' => '125.00',
        ]);

        $this->assertSame('pending', $onExpiryDate->claim_status);
        $this->assertSame('rejected', $afterExpiry->claim_status);
        $this->assertNull($afterExpiry->payout);
    }

    public function test_claims_before_the_purchase_date_are_rejected(): void
    {
        $service = app(WarrantyService::class);
        $appliance = $service->createAppliance([
            'customer_name' => 'Taylor Lee',
            'customer_phone' => '555-0102',
            'appliance_type' => 'Microwave',
            'model_number' => 'mw-300',
            'serial_number' => 'mw-300-serial',
            'purchase_date' => today()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ]);

        $claim = $service->createClaim([
            'appliance_id' => $appliance->id,
            'claim_date' => today()->subDay()->toDateString(),
            'defect_description' => 'Claim predates the purchase',
            'claim_status' => 'pending',
        ]);

        $this->assertSame('rejected', $claim->claim_status);
    }

    public function test_database_rejects_claim_statuses_outside_the_supported_values(): void
    {
        $appliance = app(WarrantyService::class)->createAppliance([
            'customer_name' => 'Morgan Taylor',
            'customer_phone' => '555-0103',
            'appliance_type' => 'Oven',
            'model_number' => 'OV-400',
            'serial_number' => 'OV-400-SERIAL',
            'purchase_date' => today()->toDateString(),
            'warranty_expiry' => today()->addYear()->toDateString(),
        ]);

        $this->expectException(QueryException::class);

        WarrantyClaim::create([
            'warranty_policy_id' => $appliance->warrantyPolicy->id,
            'claim_date' => today()->toDateString(),
            'defect_description' => 'Invalid status should not persist',
            'claim_status' => 'in_review',
        ]);
    }
}

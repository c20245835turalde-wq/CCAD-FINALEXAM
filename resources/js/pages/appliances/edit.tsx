import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Appliance = {
    id: number;
    appliance_type: string;
    model_number: string;
    serial_number: string;
    purchase_date: string;
    customer: { name: string; phone: string };
    warranty_policy: { warranty_expiry: string };
};

export default function ApplianceEdit({ appliance }: { appliance: Appliance }) {
    const { data, setData, clearErrors, setError, put, processing, errors } = useForm({
        customer_name: appliance.customer.name,
        customer_phone: appliance.customer.phone,
        appliance_type: appliance.appliance_type,
        model_number: appliance.model_number,
        serial_number: appliance.serial_number,
        purchase_date: appliance.purchase_date,
        warranty_expiry: appliance.warranty_policy.warranty_expiry,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        put(route('appliances.update', appliance.id));
    }

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Appliances', href: '/appliances' },
                { title: 'Edit appliance', href: `/appliances/${appliance.id}/edit` },
            ]}
        >
            <Head title="Edit appliance" />
            <main className="min-h-[calc(100vh-70px)] bg-[#0b2b38] p-5 text-[#b9d4dd] md:p-7">
                <div className="mb-5">
                    <p className="text-[11px] text-[#73a4b2]">Inventory</p>
                    <h1 className="mt-0.5 text-[20px] font-semibold text-[#edfaff]">Edit appliance</h1>
                </div>
                <form onSubmit={submit} className="max-w-3xl rounded-[5px] border border-[#1d4654] bg-[#0d3040] p-5">
                    <div className="grid gap-5 md:grid-cols-2">
                        {(
                            [
                                ['customer_name', 'Customer name', 'text'],
                                ['customer_phone', 'Customer phone', 'tel'],
                                ['model_number', 'Model number', 'text'],
                                ['serial_number', 'Serial number', 'text'],
                                ['purchase_date', 'Purchase date', 'date'],
                                ['warranty_expiry', 'Warranty expiry', 'date'],
                            ] as const
                        ).map(([field, label, type]) => (
                            <div key={field} className="grid gap-2">
                                <Label htmlFor={field} className="text-[10px] text-[#87abb6]">{label}</Label>
                                <Input
                                    id={field}
                                    type={type}
                                    className="h-10 rounded-[3px] border-[#285565] bg-[#0b2b38] text-[11px] text-[#d7ebf0]"
                                    inputMode={field === 'customer_phone' || field === 'model_number' ? 'numeric' : undefined}
                                    maxLength={field === 'customer_phone' ? 30 : field === 'model_number' ? 100 : undefined}
                                    value={data[field]}
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        setData(field, value);
                                        if (field === 'customer_phone') {
                                            if (value !== '' && !/^\+?[0-9 ().-]+$/.test(value)) {
                                                setError('customer_phone', 'Customer phone number must contain numbers only.');
                                            } else {
                                                clearErrors('customer_phone');
                                            }
                                        } else if (field === 'model_number') {
                                            if (value !== '' && !/^\d+$/.test(value)) {
                                                setError('model_number', 'Model number must contain numbers only.');
                                            } else {
                                                clearErrors('model_number');
                                            }
                                        }
                                    }}
                                    required
                                />
                                <InputError message={errors[field]} />
                            </div>
                        ))}
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="appliance_type" className="text-[10px] text-[#87abb6]">Appliance type</Label>
                            <select
                                id="appliance_type"
                                className="h-10 rounded-[3px] border border-[#285565] bg-[#0b2b38] px-3 text-[11px] text-[#d7ebf0]"
                                value={data.appliance_type}
                                onChange={(event) => setData('appliance_type', event.target.value)}
                                required
                            >
                                <option value="">Select an appliance type</option>
                                <option value="Major appliances">Major appliances</option>
                                <option value="Small appliances">Small appliances</option>
                                <option value="Consumer electronic">Consumer electronic</option>
                            </select>
                            <InputError message={errors.appliance_type} />
                        </div>
                    </div>
                    <div className="mt-6 flex gap-3 border-t border-[#1d4654] pt-5">
                        <Button disabled={processing} className="h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]">Update appliance</Button>
                        <Button asChild variant="outline" className="h-9 rounded-[4px] border-[#2d5966] bg-transparent px-4 text-[11px] text-[#a9c8d0] hover:bg-[#123c49] hover:text-[#dffaff]">
                            <Link href={route('appliances.index')}>Cancel</Link>
                        </Button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}

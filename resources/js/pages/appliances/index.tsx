import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { CalendarDays, Plus, Refrigerator, Search } from 'lucide-react';

type Appliance = {
    id: number;
    appliance_type: string;
    model_number: string;
    serial_number: string;
    purchase_date: string;
    customer: { name: string; phone: string };
    warranty_policy: { warranty_expiry: string };
};

type Paginated<T> = {
    data: T[];
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
};

export default function ApplianceIndex({ appliances }: { appliances: Paginated<Appliance> }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Appliances', href: '/appliances' }]}>
            <Head title="Appliances" />
            <main className="min-h-[calc(100vh-70px)] bg-[#0b2b38] p-5 text-[#b9d4dd] md:p-7">
                <div className="mb-5 flex items-end justify-between">
                    <div>
                        <p className="text-[11px] text-[#73a4b2]">Inventory</p>
                        <h1 className="mt-0.5 text-[20px] font-semibold text-[#edfaff]">Registered appliances</h1>
                    </div>
                    <Button asChild className="h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]">
                        <Link href={route('appliances.create')}>
                            <Plus className="size-3.5" /> Register appliance
                        </Link>
                    </Button>
                </div>

                <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {[
                        ['Registered', appliances.data.length, 'Current page', 'text-[#55d5df]'],
                        ['Major', appliances.data.filter((item) => item.appliance_type === 'Major appliances').length, 'Category', 'text-[#66b8df]'],
                        ['Small', appliances.data.filter((item) => item.appliance_type === 'Small appliances').length, 'Category', 'text-[#62cfa1]'],
                        ['Electronic', appliances.data.filter((item) => item.appliance_type === 'Consumer electronic').length, 'Category', 'text-[#e0a76e]'],
                    ].map(([label, value, period, color]) => (
                        <div key={String(label)} className="rounded-[5px] border border-[#1d4654] bg-[#0e3341] px-4 py-3">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-[10px] text-[#87abb6]">{label}</p>
                                    <p className={`mt-1 text-[22px] font-semibold ${color}`}>{value}</p>
                                </div>
                                <span className="rounded-full border border-[#2a5966] px-2 py-0.5 text-[8px] text-[#80abb7]">{period}</span>
                            </div>
                        </div>
                    ))}
                </section>

                {appliances.data.length > 0 ? (
                    <section className="overflow-hidden rounded-[5px] border border-[#1d4654] bg-[#0d3040]">
                        <div className="flex h-12 items-center border-b border-[#1d4654] px-4">
                            <div className="flex gap-2 text-[10px]">
                                <span className="rounded-[3px] bg-[#155b64] px-3 py-1.5 text-[#dffaff]">All appliances</span>
                            </div>
                            <div className="ml-auto flex gap-2">
                                <button className="grid size-7 place-items-center rounded-[3px] border border-[#285565] text-[#8eb3bd]" aria-label="Search appliances">
                                    <Search className="size-3" />
                                </button>
                                <button className="grid size-7 place-items-center rounded-[3px] border border-[#285565] text-[#8eb3bd]" aria-label="Filter by purchase date">
                                    <CalendarDays className="size-3" />
                                </button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-[10px]">
                                <thead className="border-b border-[#1d4654] text-[#789dab]">
                                    <tr>
                                        <th className="py-2 pl-4 font-medium">Appliance</th>
                                        <th className="py-2 font-medium">Model / serial</th>
                                        <th className="py-2 font-medium">Customer</th>
                                        <th className="py-2 font-medium">Purchased</th>
                                        <th className="py-2 font-medium">Warranty expiry</th>
                                        <th className="py-2 pr-4 font-medium">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {appliances.data.map((appliance) => (
                                        <tr key={appliance.id} className="border-b border-[#183f4d] text-[#c1d9df] last:border-0">
                                            <td className="py-3 pl-4">{appliance.appliance_type}</td>
                                            <td className="py-3">{appliance.model_number} / {appliance.serial_number}</td>
                                            <td className="py-3">{appliance.customer.name} ({appliance.customer.phone})</td>
                                            <td className="py-3">{appliance.purchase_date}</td>
                                            <td className="py-3">
                                                <span className="rounded-[3px] bg-[#164b55] px-2 py-1 text-[9px] text-[#70d7ce]">
                                                    {appliance.warranty_policy.warranty_expiry}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4">
                                                <button className="rounded-[3px] border border-[#2d5966] px-2 py-1 text-[9px] text-[#8eb3bd]">View</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {appliances.last_page > 1 && (
                            <nav className="flex flex-wrap gap-2 border-t border-[#1d4654] p-3" aria-label="Appliance pagination">
                                {appliances.links.map((link, index) => (
                                    <Link
                                        key={`${link.label}-${index}`}
                                        href={link.url ?? '#'}
                                        preserveScroll
                                        className={`rounded-[3px] border px-3 py-1 text-[10px] ${link.active ? 'border-[#40b9b2] bg-[#178e8c] text-white' : 'border-[#2d5966] text-[#8eb3bd]'} ${link.url ? '' : 'pointer-events-none opacity-50'}`}
                                    >
                                        {link.label.replace(/&laquo;|&raquo;/g, '')}
                                    </Link>
                                ))}
                            </nav>
                        )}
                    </section>
                ) : (
<<<<<<< HEAD
                    <section className="rounded-[5px] border border-dashed border-[#1d4654] bg-[#0d3040] px-6 py-12 text-center">
                        <Refrigerator className="mx-auto size-9 text-[#73a4b2]" aria-hidden="true" />
                        <h2 className="mt-4 font-medium text-[#e1f2f6]">No appliances registered yet</h2>
                        <p className="mt-1 text-[11px] text-[#789dab]">Register an appliance to keep its warranty and customer details in one place.</p>
                        <Button asChild className="mt-5 h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]">
=======
                    <div className="rounded-lg border border-dashed px-6 py-12 text-center">
                        <Refrigerator className="text-muted-foreground mx-auto size-9" aria-hidden="true" />
                        <h2 className="mt-4 font-medium">No appliances registered yet</h2>
                        <p className="text-muted-foreground mt-1 text-sm">
                            Register an appliance to keep its warranty and customer details in one place.
                        </p>
                        <Button className="mt-5" asChild>
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
                            <Link href={route('appliances.create')}>Register your first appliance</Link>
                        </Button>
                    </section>
                )}
            </main>
        </AppLayout>
    );
}

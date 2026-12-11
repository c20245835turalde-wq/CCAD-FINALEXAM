import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { CalendarDays, Plus, Refrigerator, Search, X } from 'lucide-react';
import { useState } from 'react';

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
    total: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
};

type Filters = {
    search: string;
    purchase_date_from: string;
    purchase_date_to: string;
};

type Stats = {
    registered: number;
    major: number;
    small: number;
    electronic: number;
};

export default function ApplianceIndex({ appliances, stats, filters }: { appliances: Paginated<Appliance>; stats: Stats; filters: Filters }) {
    const [search, setSearch] = useState(filters.search);
    const [purchaseDateFrom, setPurchaseDateFrom] = useState(filters.purchase_date_from);
    const [purchaseDateTo, setPurchaseDateTo] = useState(filters.purchase_date_to);
    const [selectedAppliance, setSelectedAppliance] = useState<Appliance | null>(null);
    const { errors } = usePage<{ errors: Record<string, string> }>().props;

    const submitFilters = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        router.get(
            route('appliances.index'),
            {
                search,
                purchase_date_from: purchaseDateFrom,
                purchase_date_to: purchaseDateTo,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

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
                        ['Registered', stats.registered, 'All inventory', 'text-[#55d5df]'],
                        ['Major', stats.major, 'Category', 'text-[#66b8df]'],
                        ['Small', stats.small, 'Category', 'text-[#62cfa1]'],
                        ['Electronic', stats.electronic, 'Category', 'text-[#e0a76e]'],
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

                <section className="mb-4 rounded-[5px] border border-[#1d4654] bg-[#0d3040] p-4">
                    <form
                        onSubmit={submitFilters}
                        className="grid gap-3 sm:grid-cols-[minmax(180px,1fr)_minmax(140px,180px)_minmax(140px,180px)_auto_auto] sm:items-end"
                    >
                        <label className="text-[10px] text-[#87abb6]">
                            Search inventory
                            <span className="relative mt-1 block">
                                <Search className="absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#789dab]" aria-hidden="true" />
                                <Input
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Model, serial, customer..."
                                    maxLength={100}
                                    className="h-9 border-[#285565] bg-[#0b2b38] pl-9 text-xs text-[#e1f2f6] placeholder:text-[#789dab]"
                                />
                            </span>
                        </label>
                        <label className="text-[10px] text-[#87abb6]">
                            Purchased from
                            <span className="relative mt-1 block">
                                <CalendarDays className="absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#789dab]" aria-hidden="true" />
                                <Input
                                    type="date"
                                    value={purchaseDateFrom}
                                    onChange={(event) => setPurchaseDateFrom(event.target.value)}
                                    className="h-9 border-[#285565] bg-[#0b2b38] pl-9 text-xs text-[#e1f2f6]"
                                />
                            </span>
                        </label>
                        <label className="text-[10px] text-[#87abb6]">
                            Purchased to
                            <Input
                                type="date"
                                value={purchaseDateTo}
                                onChange={(event) => setPurchaseDateTo(event.target.value)}
                                className="mt-1 h-9 border-[#285565] bg-[#0b2b38] text-xs text-[#e1f2f6]"
                            />
                        </label>
                        <Button
                            type="submit"
                            className="h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]"
                        >
                            Apply filters
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.get(route('appliances.index'))}
                            className="h-9 rounded-[4px] border-[#285565] bg-transparent px-3 text-[11px] text-[#b9d4dd] hover:bg-[#164354] hover:text-white"
                        >
                            <X className="size-3.5" /> Clear
                        </Button>
                    </form>
                    {(errors.purchase_date_from || errors.purchase_date_to || errors.search) && (
                        <p role="alert" className="mt-2 text-xs text-red-300">
                            {errors.purchase_date_from || errors.purchase_date_to || errors.search}
                        </p>
                    )}
                </section>

                {appliances.data.length > 0 ? (
                    <section className="overflow-hidden rounded-[5px] border border-[#1d4654] bg-[#0d3040]">
                        <div className="flex h-12 items-center border-b border-[#1d4654] px-4">
                            <span className="rounded-[3px] bg-[#155b64] px-3 py-1.5 text-[10px] text-[#dffaff]">All appliances</span>
                            <span className="ml-auto text-[10px] text-[#83aab5]">{appliances.total} results</span>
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
                                            <td className="py-3">
                                                {appliance.model_number} / {appliance.serial_number}
                                            </td>
                                            <td className="py-3">
                                                {appliance.customer.name} ({appliance.customer.phone})
                                            </td>
                                            <td className="py-3">{appliance.purchase_date}</td>
                                            <td className="py-3">
                                                <span className="rounded-[3px] bg-[#164b55] px-2 py-1 text-[9px] text-[#70d7ce]">
                                                    {appliance.warranty_policy.warranty_expiry}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedAppliance(appliance)}
                                                        className="rounded-[3px] border border-[#2d5966] px-2 py-1 text-[9px] text-[#8eb3bd] hover:bg-[#164354] hover:text-white"
                                                    >
                                                        View
                                                    </button>
                                                    <Link
                                                        href={route('appliances.edit', appliance.id)}
                                                        className="rounded-[3px] border border-[#40b9b2] px-2 py-1 text-[9px] text-[#70d7ce] hover:bg-[#178e8c] hover:text-white"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            if (window.confirm('Delete this appliance and its warranty records?')) {
                                                                router.delete(route('appliances.destroy', appliance.id));
                                                            }
                                                        }}
                                                        className="rounded-[3px] border border-[#76505a] px-2 py-1 text-[9px] text-[#e59aa7] hover:bg-[#713943] hover:text-white"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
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
                    <section className="rounded-[5px] border border-dashed border-[#1d4654] bg-[#0d3040] px-6 py-12 text-center">
                        <Refrigerator className="mx-auto size-9 text-[#73a4b2]" aria-hidden="true" />
                        <h2 className="mt-4 font-medium text-[#e1f2f6]">No appliances registered yet</h2>
                        <p className="mt-1 text-[11px] text-[#789dab]">
                            {search || purchaseDateFrom || purchaseDateTo
                                ? 'No appliances match these filters. Try changing or clearing the filters.'
                                : 'Register an appliance to keep its warranty and customer details in one place.'}
                        </p>
                        {search || purchaseDateFrom || purchaseDateTo ? (
                            <Button
                                type="button"
                                onClick={() => router.get(route('appliances.index'))}
                                className="mt-5 h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]"
                            >
                                Clear filters
                            </Button>
                        ) : (
                            <Button
                                asChild
                                className="mt-5 h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]"
                            >
                                <Link href={route('appliances.create')}>Register your first appliance</Link>
                            </Button>
                        )}
                    </section>
                )}
            </main>
            <Dialog open={selectedAppliance !== null} onOpenChange={(open) => !open && setSelectedAppliance(null)}>
                <DialogContent className="border-[#285565] bg-[#0d3040] text-[#e1f2f6]">
                    {selectedAppliance && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="text-[#edfaff]">{selectedAppliance.appliance_type}</DialogTitle>
                                <DialogDescription className="text-[#87abb6]">Appliance and warranty details</DialogDescription>
                            </DialogHeader>
                            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                                <dt className="text-[#87abb6]">Customer</dt>
                                <dd>{selectedAppliance.customer.name}</dd>
                                <dt className="text-[#87abb6]">Phone</dt>
                                <dd>{selectedAppliance.customer.phone}</dd>
                                <dt className="text-[#87abb6]">Model</dt>
                                <dd>{selectedAppliance.model_number}</dd>
                                <dt className="text-[#87abb6]">Serial number</dt>
                                <dd>{selectedAppliance.serial_number}</dd>
                                <dt className="text-[#87abb6]">Purchase date</dt>
                                <dd>{selectedAppliance.purchase_date}</dd>
                                <dt className="text-[#87abb6]">Warranty expiry</dt>
                                <dd>{selectedAppliance.warranty_policy.warranty_expiry}</dd>
                            </dl>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}

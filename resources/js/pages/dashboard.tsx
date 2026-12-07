import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { CalendarDays, FilePlus2, Plus, RefreshCw, Search, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';

type DashboardStats = {
    appliances: number;
    activeWarranties: number;
    pendingClaims: number;
    approvedClaims: number;
    rejectedClaims: number;
};

type ClaimStatus = 'all' | 'pending' | 'approved' | 'rejected';

type DashboardFilters = {
    status: ClaimStatus;
    search: string;
    claim_date_from: string;
    claim_date_to: string;
};

type RecentClaim = {
    id: number;
    claim_date: string;
    defect_description: string;
    claim_status: Exclude<ClaimStatus, 'all'>;
    payout: { approved_amount: string } | null;
    warranty_policy: {
        appliance: {
            appliance_type: string;
            serial_number: string;
            model_number: string | null;
            customer: { name: string };
        };
    };
};

const statusTabs: { label: string; value: ClaimStatus }[] = [
    { label: 'All', value: 'all' },
    { label: 'In progress', value: 'pending' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
];

export default function Dashboard({
    stats,
    recentClaims,
    filters,
}: {
    stats: DashboardStats;
    recentClaims: RecentClaim[];
    filters: DashboardFilters;
}) {
    const { auth, errors } = usePage<SharedData & { errors: Record<string, string> }>().props;
    const [searchOpen, setSearchOpen] = useState(Boolean(filters.search));
    const [datesOpen, setDatesOpen] = useState(Boolean(filters.claim_date_from || filters.claim_date_to));
    const [search, setSearch] = useState(filters.search);
    const [dateFrom, setDateFrom] = useState(filters.claim_date_from);
    const [dateTo, setDateTo] = useState(filters.claim_date_to);
    const [selectedClaim, setSelectedClaim] = useState<RecentClaim | null>(null);
    const [refreshing, setRefreshing] = useState(false);

    const updateFilters = (next: Partial<DashboardFilters>) => {
        router.get(
            route('dashboard'),
            {
                status: next.status ?? filters.status,
                search: next.search ?? filters.search,
                claim_date_from: next.claim_date_from ?? filters.claim_date_from,
                claim_date_to: next.claim_date_to ?? filters.claim_date_to,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const submitFilters = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        updateFilters({
            search,
            claim_date_from: dateFrom,
            claim_date_to: dateTo,
        });
    };

    const clearFilters = () => {
        setSearch('');
        setDateFrom('');
        setDateTo('');
        updateFilters({ search: '', claim_date_from: '', claim_date_to: '' });
    };

    const refreshDashboard = () => {
        router.reload({
            only: ['stats', 'recentClaims', 'filters'],
            onStart: () => setRefreshing(true),
            onFinish: () => setRefreshing(false),
        });
    };

    const claimCounts = [
        { label: 'Pending', value: stats.pendingClaims, color: 'bg-[#e1b96a]' },
        { label: 'Approved', value: stats.approvedClaims, color: 'bg-[#70d7ce]' },
        { label: 'Rejected', value: stats.rejectedClaims, color: 'bg-[#9fc3cf]' },
    ];
    const maxClaimCount = Math.max(...claimCounts.map(({ value }) => value), 1);

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }]}>
            <Head title="Dashboard" />
            <main className="min-h-[calc(100vh-70px)] bg-[#0b2b38] p-5 text-[#b9d4dd] md:p-7">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-[11px] text-[#73a4b2]">Welcome back!</p>
                        <h1 className="mt-0.5 text-[20px] font-semibold text-[#edfaff]">{auth.user.name}</h1>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            asChild
                            className="h-9 rounded-[4px] border border-[#2c9d99] bg-[#0d4f5a] px-4 text-[11px] text-white hover:bg-[#14616a]"
                        >
                            <Link href={route('appliances.create')}>
                                <Plus className="size-3.5" /> New appliance
                            </Link>
                        </Button>
                        <Button
                            asChild
                            className="h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]"
                        >
                            <Link href={route('warranty-claims.create')}>
                                <FilePlus2 className="size-3.5" /> New claim
                            </Link>
                        </Button>
                    </div>
                </div>

                <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Warranty dashboard summary">
                    {[
                        ['Appliances', stats.appliances, 'Registered inventory', 'text-[#55d5df]'],
                        ['Pending claims', stats.pendingClaims, 'Awaiting review', 'text-[#66b8df]'],
                        ['Approved claims', stats.approvedClaims, 'Resolved', 'text-[#62cfa1]'],
                        ['Active warranties', stats.activeWarranties, 'Current coverage', 'text-[#e0a76e]'],
                    ].map(([label, value, caption, color]) => (
                        <div key={String(label)} className="rounded-[5px] border border-[#1d4654] bg-[#0e3341] px-4 py-3">
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="text-[10px] text-[#87abb6]">{label}</p>
                                    <p className={`mt-1 text-[22px] font-semibold ${color}`}>{value}</p>
                                </div>
                                <span className="rounded-full border border-[#2a5966] px-2 py-0.5 text-[8px] text-[#80abb7]">{caption}</span>
                            </div>
                        </div>
                    ))}
                </section>

                <section className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_260px]">
                    <div className="overflow-hidden rounded-[5px] border border-[#1d4654] bg-[#0d3040]">
                        <div className="flex min-h-12 flex-wrap items-center gap-2 border-b border-[#1d4654] px-4 py-2">
                            <div className="flex flex-wrap gap-1 text-[10px]" role="group" aria-label="Filter claims by status">
                                {statusTabs.map((tab) => (
                                    <button
                                        key={tab.value}
                                        type="button"
                                        aria-pressed={filters.status === tab.value}
                                        onClick={() => updateFilters({ status: tab.value })}
                                        className={`rounded-[3px] px-3 py-1.5 transition ${filters.status === tab.value ? 'bg-[#155b64] text-[#dffaff]' : 'text-[#83aab5] hover:bg-[#123c49] hover:text-white'}`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                            <div className="ml-auto flex gap-2">
                                <button
                                    type="button"
                                    aria-label="Toggle claim search"
                                    aria-expanded={searchOpen}
                                    onClick={() => setSearchOpen((open) => !open)}
                                    className={`grid size-8 place-items-center rounded-[3px] border border-[#285565] ${searchOpen ? 'bg-[#155b64] text-white' : 'text-[#8eb3bd] hover:bg-[#123c49]'}`}
                                >
                                    <Search className="size-3.5" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Toggle claim date filters"
                                    aria-expanded={datesOpen}
                                    onClick={() => setDatesOpen((open) => !open)}
                                    className={`grid size-8 place-items-center rounded-[3px] border border-[#285565] ${datesOpen ? 'bg-[#155b64] text-white' : 'text-[#8eb3bd] hover:bg-[#123c49]'}`}
                                >
                                    <CalendarDays className="size-3.5" />
                                </button>
                            </div>
                        </div>

                        {(searchOpen || datesOpen) && (
                            <form
                                onSubmit={submitFilters}
                                className="grid gap-3 border-b border-[#1d4654] bg-[#0b2936] p-4 sm:grid-cols-2 xl:grid-cols-[minmax(180px,1fr)_minmax(145px,180px)_minmax(145px,180px)_auto_auto] xl:items-end"
                            >
                                {searchOpen && (
                                    <label className="text-[10px] text-[#87abb6]">
                                        Search claims
                                        <Input
                                            value={search}
                                            onChange={(event) => setSearch(event.target.value)}
                                            maxLength={100}
                                            placeholder="Customer, serial, defect..."
                                            className="mt-1 h-9 border-[#285565] bg-[#0b2b38] text-xs text-[#e1f2f6] placeholder:text-[#789dab]"
                                        />
                                    </label>
                                )}
                                {datesOpen && (
                                    <>
                                        <label className="text-[10px] text-[#87abb6]">
                                            Claim date from
                                            <Input
                                                type="date"
                                                value={dateFrom}
                                                onChange={(event) => setDateFrom(event.target.value)}
                                                className="mt-1 h-9 border-[#285565] bg-[#0b2b38] text-xs text-[#e1f2f6]"
                                            />
                                        </label>
                                        <label className="text-[10px] text-[#87abb6]">
                                            Claim date to
                                            <Input
                                                type="date"
                                                value={dateTo}
                                                onChange={(event) => setDateTo(event.target.value)}
                                                className="mt-1 h-9 border-[#285565] bg-[#0b2b38] text-xs text-[#e1f2f6]"
                                            />
                                        </label>
                                    </>
                                )}
                                <Button
                                    type="submit"
                                    className="h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]"
                                >
                                    Apply filters
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={clearFilters}
                                    className="h-9 rounded-[4px] border-[#285565] bg-transparent px-3 text-[11px] text-[#b9d4dd] hover:bg-[#164354] hover:text-white"
                                >
                                    <X className="size-3.5" /> Clear
                                </Button>
                                {(errors.claim_date_from || errors.claim_date_to || errors.search || errors.status) && (
                                    <p role="alert" className="text-xs text-red-300 sm:col-span-2 xl:col-span-full">
                                        {errors.claim_date_from || errors.claim_date_to || errors.search || errors.status}
                                    </p>
                                )}
                            </form>
                        )}

                        <div className="flex items-center justify-between border-b border-[#1d4654] px-4 py-2 text-[10px] text-[#789dab]">
                            <span>
                                Latest {recentClaims.length} {recentClaims.length === 1 ? 'claim' : 'claims'}
                            </span>
                            {(filters.search || filters.claim_date_from || filters.claim_date_to) && <span>Filtered results</span>}
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-[10px]">
                                <thead className="border-b border-[#1d4654] text-[#789dab]">
                                    <tr>
                                        <th className="py-2 pl-4 font-medium">Case ID</th>
                                        <th className="py-2 font-medium">Registration</th>
                                        <th className="py-2 font-medium">Customer</th>
                                        <th className="py-2 font-medium">Model</th>
                                        <th className="py-2 font-medium">Status</th>
                                        <th className="py-2 pr-4 font-medium">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentClaims.map((claim) => (
                                        <tr key={claim.id} className="border-b border-[#183f4d] text-[#c1d9df] last:border-0">
                                            <td className="py-3 pl-4">#{String(claim.id).padStart(6, '0')}</td>
                                            <td className="py-3">{claim.claim_date}</td>
                                            <td className="py-3">{claim.warranty_policy.appliance.customer.name}</td>
                                            <td className="py-3">
                                                {claim.warranty_policy.appliance.model_number ?? claim.warranty_policy.appliance.appliance_type}
                                            </td>
                                            <td className="py-3">
                                                <span
                                                    className={`rounded-[3px] px-2 py-1 text-[9px] capitalize ${claim.claim_status === 'approved' ? 'bg-[#164b55] text-[#70d7ce]' : claim.claim_status === 'pending' ? 'bg-[#66522e] text-[#e1b96a]' : 'bg-[#234755] text-[#9fc3cf]'}`}
                                                >
                                                    {claim.claim_status}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4">
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedClaim(claim)}
                                                    className="rounded-[3px] border border-[#2d5966] px-2 py-1 text-[9px] text-[#8eb3bd] hover:bg-[#164354] hover:text-white"
                                                >
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {recentClaims.length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="py-12 text-center text-[#789dab]">
                                                {filters.search || filters.claim_date_from || filters.claim_date_to || filters.status !== 'all'
                                                    ? 'No claims match these filters.'
                                                    : 'No warranty claims yet.'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <aside className="rounded-[5px] border border-[#1d4654] bg-[#0d3040] p-4">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="text-[11px] font-semibold text-[#e1f2f6]">Claim status</h2>
                                <p className="mt-1 text-[9px] text-[#789dab]">Current totals</p>
                            </div>
                            <button
                                type="button"
                                onClick={refreshDashboard}
                                disabled={refreshing}
                                aria-label="Refresh dashboard data"
                                className="grid size-8 place-items-center rounded-[3px] text-[#789dab] transition hover:bg-[#164354] hover:text-white disabled:opacity-60"
                            >
                                <RefreshCw className={`size-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                            </button>
                        </div>
                        <div className="flex h-36 items-end justify-around gap-6 border-b border-[#1d4654] px-4">
                            {claimCounts.map(({ label, value, color }) => (
                                <div key={label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                                    <span className="text-[10px] text-[#a9c7ce]">{value}</span>
                                    <div
                                        className={`w-full max-w-10 rounded-t-sm ${color}`}
                                        style={{
                                            height: `${value === 0 ? 2 : Math.max(8, (value / maxClaimCount) * 100)}%`,
                                            opacity: value === 0 ? 0.25 : 0.8,
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 flex justify-around text-[8px] text-[#789dab]">
                            {claimCounts.map(({ label }) => (
                                <span key={label}>{label}</span>
                            ))}
                        </div>
                    </aside>
                </section>
            </main>

            <Dialog open={selectedClaim !== null} onOpenChange={(open) => !open && setSelectedClaim(null)}>
                <DialogContent className="border-[#285565] bg-[#0d3040] text-[#e1f2f6]">
                    {selectedClaim && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="text-[#edfaff]">Claim #{String(selectedClaim.id).padStart(6, '0')}</DialogTitle>
                                <DialogDescription className="text-[#87abb6]">Warranty claim details</DialogDescription>
                            </DialogHeader>
                            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                                <dt className="text-[#87abb6]">Customer</dt>
                                <dd>{selectedClaim.warranty_policy.appliance.customer.name}</dd>
                                <dt className="text-[#87abb6]">Appliance</dt>
                                <dd>{selectedClaim.warranty_policy.appliance.appliance_type}</dd>
                                <dt className="text-[#87abb6]">Model / serial</dt>
                                <dd>
                                    {selectedClaim.warranty_policy.appliance.model_number ?? '—'} /{' '}
                                    {selectedClaim.warranty_policy.appliance.serial_number}
                                </dd>
                                <dt className="text-[#87abb6]">Claim date</dt>
                                <dd>{selectedClaim.claim_date}</dd>
                                <dt className="text-[#87abb6]">Status</dt>
                                <dd className="capitalize">{selectedClaim.claim_status}</dd>
                                <dt className="text-[#87abb6]">Approved amount</dt>
                                <dd>{selectedClaim.payout?.approved_amount ?? '—'}</dd>
                                <dt className="col-span-2 text-[#87abb6]">Defect description</dt>
                                <dd className="col-span-2 whitespace-pre-wrap">{selectedClaim.defect_description}</dd>
                            </dl>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}

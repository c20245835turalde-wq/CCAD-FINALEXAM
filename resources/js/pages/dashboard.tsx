import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { CalendarDays, FilePlus2, Plus, RefreshCw, Search } from 'lucide-react';
import { type SharedData } from '@/types';

type DashboardStats = {
    appliances: number;
    activeWarranties: number;
    pendingClaims: number;
    approvedClaims: number;
};

type RecentClaim = {
    id: number;
    claim_date: string;
    defect_description: string;
    claim_status: string;
    warranty_policy: {
        appliance: {
            appliance_type: string;
            serial_number: string;
            model_number?: string;
            customer: { name: string };
        };
    };
};

export default function Dashboard({ stats, recentClaims }: { stats: DashboardStats; recentClaims: RecentClaim[] }) {
    const { auth } = usePage<SharedData>().props;
    const claims = recentClaims;

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }]}>
            <Head title="Dashboard" />
            <main className="min-h-[calc(100vh-70px)] bg-[#0b2b38] p-5 text-[#b9d4dd] md:p-7">
                <div className="mb-5 flex items-end justify-between">
                    <div>
<<<<<<< HEAD
                        <p className="text-[11px] text-[#73a4b2]">Welcome back!</p>
                        <h1 className="mt-0.5 text-[20px] font-semibold text-[#edfaff]">{auth.user.name}</h1>
=======
                        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
                        <p className="text-muted-foreground mt-1 text-sm">An overview of your appliances and warranty claims.</p>
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
                    </div>
                    <div className="flex gap-2">
                        <Button asChild className="h-9 rounded-[4px] border border-[#2c9d99] bg-[#0d4f5a] px-4 text-[11px] text-white hover:bg-[#14616a]">
                            <Link href="/appliances/create"><Plus className="mr-1 size-3.5" /> New appliance</Link>
                        </Button>
                        <Button asChild className="h-9 rounded-[4px] border border-[#40b9b2] bg-[#178e8c] px-4 text-[11px] text-white hover:bg-[#20a09c]">
                            <Link href="/warranty-claims/create"><FilePlus2 className="mr-1 size-3.5" /> New claim</Link>
                        </Button>
                    </div>
                </div>

<<<<<<< HEAD
                <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {[
                        ['New', stats.appliances, 'Registered', 'text-[#55d5df]'],
                        ['In Progress', stats.pendingClaims, '7 days ago', 'text-[#66b8df]'],
                        ['Completed', stats.approvedClaims, 'This quarter', 'text-[#62cfa1]'],
                        ['Active Warranties', stats.activeWarranties, 'Total active', 'text-[#e0a76e]'],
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

                <section className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_260px]">
                    <div className="overflow-hidden rounded-[5px] border border-[#1d4654] bg-[#0d3040]">
                        <div className="flex h-12 items-center border-b border-[#1d4654] px-4">
                            <div className="flex gap-2 text-[10px]">
                                <span className="rounded-[3px] bg-[#155b64] px-3 py-1.5 text-[#dffaff]">All</span>
                                <span className="px-3 py-1.5 text-[#83aab5]">In Progress</span>
                                <span className="px-3 py-1.5 text-[#83aab5]">Estimated</span>
                            </div>
                            <div className="ml-auto flex gap-2">
                                <button className="grid size-7 place-items-center rounded-[3px] border border-[#285565]"><Search className="size-3" /></button>
                                <button className="grid size-7 place-items-center rounded-[3px] border border-[#285565]"><CalendarDays className="size-3" /></button>
=======
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Summary">
                    {summaryItems.map(({ key, label, icon: Icon, href }) => (
                        <Card key={key}>
                            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-muted-foreground text-sm font-medium">{label}</CardTitle>
                                <Icon className="text-muted-foreground size-4" aria-hidden="true" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-semibold">{stats[key]}</p>
                                <Link href={href} className="text-muted-foreground hover:text-foreground mt-3 inline-flex items-center gap-1 text-sm">
                                    View details <ArrowRight className="size-3.5" aria-hidden="true" />
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </section>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Recent warranty claims</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {recentClaims.length > 0 ? (
                            <div className="divide-y">
                                {recentClaims.map((claim) => (
                                    <div
                                        key={claim.id}
                                        className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium">
                                                {claim.warranty_policy.appliance.appliance_type}
                                                <span className="text-muted-foreground font-normal">
                                                    {' '}
                                                    · {claim.warranty_policy.appliance.customer.name}
                                                </span>
                                            </p>
                                            <p className="text-muted-foreground mt-1 truncate text-sm">
                                                {claim.defect_description} · Serial {claim.warranty_policy.appliance.serial_number}
                                            </p>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-3 text-sm">
                                            <span className="text-muted-foreground">{claim.claim_date}</span>
                                            <span className="bg-muted rounded-full px-2.5 py-1 font-medium capitalize">{claim.claim_status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-lg border border-dashed px-6 py-10 text-center">
                                <ShieldCheck className="text-muted-foreground mx-auto size-8" aria-hidden="true" />
                                <h2 className="mt-3 font-medium">No warranty claims yet</h2>
                                <p className="text-muted-foreground mt-1 text-sm">Claims you file will show up here.</p>
                                <Button className="mt-4" variant="outline" asChild>
                                    <Link href="/warranty-claims/create">File your first claim</Link>
                                </Button>
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
                            </div>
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
                                    {claims.map((claim) => (
                                        <tr key={claim.id} className="border-b border-[#183f4d] text-[#c1d9df] last:border-0">
                                            <td className="py-3 pl-4">#{String(claim.id).padStart(6, '0')}</td>
                                            <td className="py-3">{claim.claim_date}</td>
                                            <td className="py-3">{claim.warranty_policy.appliance.customer.name}</td>
                                            <td className="py-3">{claim.warranty_policy.appliance.model_number ?? claim.warranty_policy.appliance.appliance_type}</td>
                                            <td className="py-3">
                                                <span className={`rounded-[3px] px-2 py-1 text-[9px] capitalize ${claim.claim_status === 'approved' ? 'bg-[#164b55] text-[#70d7ce]' : claim.claim_status === 'pending' ? 'bg-[#66522e] text-[#e1b96a]' : 'bg-[#234755] text-[#9fc3cf]'}`}>
                                                    {claim.claim_status}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4"><button className="rounded-[3px] border border-[#2d5966] px-2 py-1 text-[9px] text-[#8eb3bd]">View</button></td>
                                        </tr>
                                    ))}
                                    {claims.length === 0 && (
                                        <tr><td colSpan={6} className="py-12 text-center text-[#789dab]">No warranty claims yet</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <aside className="rounded-[5px] border border-[#1d4654] bg-[#0d3040] p-4">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-[11px] font-semibold text-[#e1f2f6]">Activity</h2>
                            <button className="text-[#789dab]"><RefreshCw className="size-3" /></button>
                        </div>
                        <div className="flex h-36 items-end gap-3 border-b border-[#1d4654] px-2">
                            {[42, 58, 38, 72, 46, 82, 55, 68, 44, 74, 52, 64].map((height, index) => (
                                <div key={index} className="flex-1 rounded-t-sm bg-[#1d9ba0]" style={{ height: `${height}%`, opacity: 0.45 + (index % 3) * 0.18 }} />
                            ))}
                        </div>
                        <div className="mt-3 flex justify-between text-[8px] text-[#789dab]"><span>Sep</span><span>Oct</span><span>Nov</span></div>
                    </aside>
                </section>
            </main>
        </AppLayout>
    );
}

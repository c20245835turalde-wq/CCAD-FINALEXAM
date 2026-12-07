import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDown, ArrowRight, BadgeCheck, Check, ClipboardCheck, FileText, LayoutDashboard, Package, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
    {
        icon: Package,
        title: 'Know what you have',
        description: 'Keep appliance models, serial numbers, purchase dates, and customer details together.',
    },
    {
        icon: ShieldCheck,
        title: 'Stay ahead of coverage',
        description: 'See warranty dates alongside each appliance, so coverage is easy to check when it matters.',
    },
    {
        icon: ClipboardCheck,
        title: 'Handle claims with context',
        description: 'Record a claim against its appliance and review its status from one clear workspace.',
    },
];

const steps = [
    { number: '01', title: 'Register', description: 'Add an appliance, its owner, and warranty dates.' },
    { number: '02', title: 'Keep track', description: 'Find records quickly and see coverage at a glance.' },
    { number: '03', title: 'Resolve', description: 'Create a claim and follow its status through to a decision.' },
];

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const primaryHref = auth.user ? route('dashboard') : route('register');

    return (
        <>
            <Head title="Clearpanel | Appliance warranties, made simple">
                <meta
                    name="description"
                    content="Keep appliance registrations, warranty coverage, and customer claims organized in one clear workspace with Clearpanel."
                />
            </Head>
            <div className="min-h-screen overflow-hidden bg-[#071c25] text-[#e2f2f5]">
                <header className="relative z-10 border-b border-[#173642] bg-[#071c25]/90 backdrop-blur">
                    <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
                        <Link href={route('home')} className="flex items-center gap-2.5" aria-label="Clearpanel home">
                            <span className="grid size-9 place-items-center rounded-xl bg-[#19a5a3] text-sm font-bold text-white shadow-[0_0_24px_rgba(25,165,163,0.2)]">
                                C
                            </span>
                            <span className="text-[17px] font-semibold tracking-tight text-white">Clearpanel</span>
                        </Link>

                        <div className="hidden items-center gap-8 text-sm text-[#9cbac3] md:flex">
                            <a className="transition hover:text-white" href="#features">
                                Features
                            </a>
                            <a className="transition hover:text-white" href="#how-it-works">
                                How it works
                            </a>
                            <a className="transition hover:text-white" href="#about">
                                About
                            </a>
                        </div>

                        <div className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#28515d] px-4 text-sm font-medium text-[#d9edf1] transition hover:border-[#3d8d91] hover:bg-[#103441]"
                                >
                                    <LayoutDashboard className="size-4" />
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="hidden px-3 py-2 text-sm font-medium text-[#b3cbd1] transition hover:text-white sm:inline-flex"
                                    >
                                        Sign in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#168e8c] px-4 text-sm font-semibold text-white transition hover:bg-[#1aa29e]"
                                    >
                                        Get started <ArrowRight className="size-4" />
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main>
                    <section className="relative isolate">
                        <div className="pointer-events-none absolute -top-32 right-[-8rem] -z-10 size-[34rem] rounded-full bg-[#0f777b]/20 blur-[120px]" />
                        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pt-28 lg:pb-28">
                            <div>
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1d4b56] bg-[#0d303c] px-3 py-1.5 text-xs font-medium text-[#78d7d0]">
                                    <Sparkles className="size-3.5" />
                                    Appliance care, made clear
                                </div>
                                <h1 className="max-w-2xl text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-white sm:text-5xl lg:text-[64px]">
                                    Every appliance.
                                    <span className="mt-1 block bg-gradient-to-r from-[#56d4d0] to-[#74b9ed] bg-clip-text text-transparent">
                                        Every warranty.
                                    </span>
                                    <span className="mt-1 block">One clear view.</span>
                                </h1>
                                <p className="mt-6 max-w-xl text-base leading-7 text-[#9dbbc4] sm:text-lg sm:leading-8">
                                    Keep registrations, coverage dates, customers, and claims organized in one calm, dependable workspace. Spend less
                                    time searching and more time taking care of the next thing.
                                </p>
                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    <Link
                                        href={primaryHref}
                                        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#168e8c] px-6 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(22,142,140,0.2)] transition hover:-translate-y-0.5 hover:bg-[#1aa29e]"
                                    >
                                        {auth.user ? 'Open your dashboard' : 'Create your workspace'}
                                        <ArrowRight className="size-4" />
                                    </Link>
                                    <a
                                        href="#features"
                                        className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#28515d] px-6 text-sm font-medium text-[#d5e8ec] transition hover:border-[#3e7d86] hover:bg-[#0d303c]"
                                    >
                                        Explore features <ArrowDown className="size-4" />
                                    </a>
                                </div>
                                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#8baab4]">
                                    <span className="inline-flex items-center gap-2">
                                        <Check className="size-4 text-[#5bd0bd]" /> Clear customer records
                                    </span>
                                    <span className="inline-flex items-center gap-2">
                                        <Check className="size-4 text-[#5bd0bd]" /> Warranty dates at a glance
                                    </span>
                                </div>
                            </div>

                            <div className="relative mx-auto w-full max-w-[560px]">
                                <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#1aa29e]/15 via-transparent to-[#378ac2]/10 blur-2xl" />
                                <div className="relative rounded-2xl border border-[#234955] bg-[#0c2834] p-3 shadow-[0_32px_100px_rgba(0,0,0,0.35)] sm:p-5">
                                    <div className="flex items-center justify-between border-b border-[#1b3d49] px-2 pb-4">
                                        <div>
                                            <p className="text-[11px] text-[#73a4b2]">CLEARPANEL WORKSPACE</p>
                                            <h2 className="mt-1 text-sm font-semibold text-white">Appliance overview</h2>
                                        </div>
                                        <span className="rounded-full border border-[#28545f] px-2.5 py-1 text-[10px] text-[#91b2bb]">Preview</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 py-4 sm:grid-cols-3">
                                        {[
                                            { label: 'Inventory', value: 'Appliances', icon: Package, color: 'text-[#5bd1da]' },
                                            { label: 'Coverage', value: 'Warranties', icon: ShieldCheck, color: 'text-[#67d1ae]' },
                                            { label: 'Resolution', value: 'Claims', icon: FileText, color: 'text-[#81baf0]' },
                                        ].map(({ label, value, icon: Icon, color }) => (
                                            <div key={label} className="rounded-xl border border-[#1d414d] bg-[#0e303c] p-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[10px] text-[#8eabb4]">{label}</span>
                                                    <Icon className={`size-4 ${color}`} />
                                                </div>
                                                <p className="mt-3 text-sm font-semibold text-[#e7f4f6]">{value}</p>
                                                <div className="mt-3 h-1 rounded-full bg-[#183e49]">
                                                    <div className={`h-1 w-2/3 rounded-full bg-current ${color}`} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="rounded-xl border border-[#1d414d] bg-[#0a222d] p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-[10px] text-[#7fa2ad]">SAMPLE RECORD</p>
                                                <p className="mt-1 text-sm font-semibold text-white">Appliance details, together</p>
                                            </div>
                                            <span className="grid size-9 place-items-center rounded-lg bg-[#123e48] text-[#65d2c8]">
                                                <BadgeCheck className="size-5" />
                                            </span>
                                        </div>
                                        <div className="mt-4 grid grid-cols-2 gap-3">
                                            <div className="rounded-lg bg-[#0e303c] px-3 py-2.5">
                                                <p className="text-[10px] text-[#7fa2ad]">CUSTOMER</p>
                                                <p className="mt-1 text-xs font-medium text-[#dcedf0]">Owner details</p>
                                            </div>
                                            <div className="rounded-lg bg-[#0e303c] px-3 py-2.5">
                                                <p className="text-[10px] text-[#7fa2ad]">WARRANTY</p>
                                                <p className="mt-1 text-xs font-medium text-[#dcedf0]">Coverage dates</p>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center gap-3 border-t border-[#1b3d49] pt-4">
                                            <span className="grid size-8 place-items-center rounded-full bg-[#164b55] text-[#71d7ce]">
                                                <Check className="size-4" />
                                            </span>
                                            <div>
                                                <p className="text-xs font-medium text-[#dcedf0]">Ready when you need it</p>
                                                <p className="mt-0.5 text-[10px] text-[#7fa2ad]">A complete record, without the paper trail</p>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="px-1 pt-3 text-center text-[10px] text-[#668a95]">
                                        A simple workspace for the details that keep things moving.
                                    </p>
                                </div>
                                <div className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-xl border border-[#28515d] bg-[#102e39] px-4 py-3 shadow-xl sm:flex">
                                    <span className="grid size-8 place-items-center rounded-lg bg-[#133f45] text-[#5bd1bc]">
                                        <ShieldCheck className="size-4" />
                                    </span>
                                    <span className="text-xs font-medium text-[#d8ebef]">Coverage, always in reach</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section id="features" className="scroll-mt-20 border-y border-[#163641] bg-[#09232e]">
                        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
                            <div className="max-w-2xl">
                                <p className="text-xs font-semibold tracking-[0.18em] text-[#5bd0c4] uppercase">Made for the everyday</p>
                                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                    The right details, right where you need them.
                                </h2>
                                <p className="mt-4 text-sm leading-7 text-[#94b3bc] sm:text-base">
                                    Clearpanel brings your appliance records and warranty work into one straightforward workflow.
                                </p>
                            </div>
                            <div className="mt-10 grid gap-4 md:grid-cols-3">
                                {features.map(({ icon: Icon, title, description }) => (
                                    <article
                                        key={title}
                                        className="group rounded-2xl border border-[#1c414d] bg-[#0b2b37] p-6 transition hover:-translate-y-1 hover:border-[#31737a] hover:bg-[#0d303c]"
                                    >
                                        <span className="grid size-11 place-items-center rounded-xl border border-[#23505a] bg-[#103843] text-[#5bd0c4] transition group-hover:bg-[#15515a]">
                                            <Icon className="size-5" />
                                        </span>
                                        <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-[#91afb8]">{description}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="how-it-works" className="scroll-mt-20">
                        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:py-24">
                            <div>
                                <p className="text-xs font-semibold tracking-[0.18em] text-[#5bd0c4] uppercase">A clearer workflow</p>
                                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                    From first entry to final decision.
                                </h2>
                                <p className="mt-4 max-w-md text-sm leading-7 text-[#94b3bc] sm:text-base">
                                    Keep each step connected, so the information you need is easy to find when a customer needs help.
                                </p>
                                <Link
                                    href={primaryHref}
                                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#62d4ca] transition hover:text-white"
                                >
                                    {auth.user ? 'Go to your workspace' : 'Start organizing'} <ArrowRight className="size-4" />
                                </Link>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-3">
                                {steps.map((step) => (
                                    <article key={step.number} className="rounded-2xl border border-[#1c414d] bg-[#0b2934] p-5">
                                        <p className="text-xs font-semibold tracking-widest text-[#4fbdb8]">{step.number}</p>
                                        <h3 className="mt-6 text-lg font-semibold text-white">{step.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-[#91afb8]">{step.description}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="about" className="scroll-mt-20 px-5 pb-20 sm:px-8 lg:pb-24">
                        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#25606a] bg-gradient-to-br from-[#10434c] via-[#0d3741] to-[#102b3b] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
                            <div className="pointer-events-none absolute -top-24 -right-10 size-72 rounded-full bg-[#28b3a5]/15 blur-[80px]" />
                            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                                <div className="max-w-2xl">
                                    <p className="text-xs font-semibold tracking-[0.18em] text-[#77dbce] uppercase">A better way to keep track</p>
                                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                        Make every appliance record easier to manage.
                                    </h2>
                                    <p className="mt-4 text-sm leading-7 text-[#b0cbd1] sm:text-base">
                                        Start with the records you have. Keep the important details clear as your work grows.
                                    </p>
                                </div>
                                <Link
                                    href={primaryHref}
                                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#20a29a] px-6 text-sm font-semibold text-white transition hover:bg-[#28b5aa]"
                                >
                                    {auth.user ? 'Open dashboard' : 'Get started'} <ArrowRight className="size-4" />
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-[#173642]">
                    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-[#7899a3] sm:flex-row sm:items-center sm:justify-between sm:px-8">
                        <Link href={route('home')} className="flex items-center gap-2 font-semibold text-[#dceef1]">
                            <span className="grid size-6 place-items-center rounded-md bg-[#168e8c] text-[10px] text-white">C</span>
                            Clearpanel
                        </Link>
                        <p>Appliance records and warranty workflows, made clearer.</p>
                        <div className="flex gap-5">
                            {auth.user ? (
                                <Link href={route('dashboard')} className="transition hover:text-white">
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="transition hover:text-white">
                                        Sign in
                                    </Link>
                                    <Link href={route('register')} className="transition hover:text-white">
                                        Create account
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}

import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BarChart3, FileText, LayoutDashboard, Package, Settings, Users } from 'lucide-react';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Clients',
        url: '/appliances',
        icon: Users,
    },
    {
        title: 'Claims',
        url: '/warranty-claims',
        icon: FileText,
    },
    {
        title: 'Appliances',
        url: '/appliances',
        icon: Package,
    },
    {
        title: 'Appointments',
        url: '/warranty-claims',
        icon: BarChart3,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="sidebar" className="border-r-0 bg-[#08212d] text-[#d8edf4]">
            <SidebarHeader className="h-[70px] justify-center border-b border-[#1d4655] px-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch className="gap-2 text-[#eafaff]">
                                <div className="grid size-8 place-items-center rounded-lg bg-[#19a5a3] text-sm font-bold">C</div>
                                <span className="text-[15px] font-semibold tracking-tight">Clearpanel</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="gap-0 px-2 py-4">
                <p className="px-3 pb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#70a1af]">Main menu</p>
                <NavMain items={mainNavItems} />
                <p className="mt-5 px-3 pb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#70a1af]">Management</p>
                <NavMain items={[
                    { title: 'Affiliate Management', url: '/appliances', icon: Users },
                    { title: 'Calendar', url: '/warranty-claims', icon: BarChart3 },
                    { title: 'Settings', url: '/settings/profile', icon: Settings },
                ]} />
            </SidebarContent>

            <SidebarFooter className="border-t border-[#1d4655] p-3">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

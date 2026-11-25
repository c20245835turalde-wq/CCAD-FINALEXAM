import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { Bell, Maximize2, Search } from 'lucide-react';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    return (
        <header className="flex h-[70px] shrink-0 items-center border-b border-[#193e4d] bg-[#0b2a38] px-5 text-[#dff3f8]">
            <SidebarTrigger className="-ml-1 text-[#dff3f8]" />
            <span className="ml-3 text-[11px] text-[#89aab5]">Search: &nbsp;Clearpanel</span>
            <div className="ml-auto flex items-center gap-3">
                <span className="rounded-full border border-[#234b59] px-3 py-1 text-[10px]">EN</span>
                <Search className="size-4 text-[#86abb7]" />
                <Maximize2 className="size-4 text-[#86abb7]" />
                <Bell className="size-4 text-[#86abb7]" />
            </div>
        </header>
    );
}

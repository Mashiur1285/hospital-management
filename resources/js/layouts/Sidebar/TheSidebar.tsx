import { useState } from 'react';
import {
    Banknote,
    BarChart3,
    Building2,
    HandCoins,
    LayoutDashboard,
    List,
    ReceiptText,
    Search,
    Settings,
    Stethoscope,
    TestTubeDiagonal,
    Users,
} from 'lucide-react';
import SidebarMultiLevelMenu from './Partials/SidebarMultiLevelMenu';
import SidebarSingleLink from './Partials/SidebarSingleLink';

export default function TheSidebar() {
    const [searchQuery, setSearchQuery] = useState('');

    const searchLower = searchQuery.toLowerCase();

    // Helper to check if a single link matches the search query
    const matchesQuery = (label: string) => {
        return label.toLowerCase().includes(searchLower);
    };

    // Helper to filter submenus of multi-level menu
    const filterSubmenu = (submenu: { label: string; href: string; icon: any }[]) => {
        return submenu.filter(item => item.label.toLowerCase().includes(searchLower));
    };

    // Submenu structures for filtering
    const commissionSubmenu = [
        { label: 'Doctor Commission', href: '/commissions/doctors', icon: Stethoscope },
        { label: 'Agent Commission', href: '/commissions/agents', icon: Users },
    ];
    const filteredCommissionSubmenu = filterSubmenu(commissionSubmenu);
    const showCommissions = matchesQuery('Commissions') || filteredCommissionSubmenu.length > 0;

    const reportsSubmenu = [
        { label: 'Sales Report', href: '/reports/sales', icon: List },
        { label: 'Payment Report', href: '/reports/payments', icon: Banknote },
        { label: 'Test Report', href: '/reports/tests', icon: TestTubeDiagonal },
    ];
    const filteredReportsSubmenu = filterSubmenu(reportsSubmenu);
    const showReports = matchesQuery('Reports') || filteredReportsSubmenu.length > 0;

    return (
        <aside
            id="logo-sidebar"
            className="fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform -translate-x-full bg-linear-to-b from-cyan-600 to-cyan-700 border-r border-cyan-800/40 sm:translate-x-0 shadow-lg flex flex-col"
            aria-label="Sidebar"
        >
            {/* Search Box */}
            <div className="px-3 mb-4 flex-shrink-0">
                <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <Search className="w-4 h-4 text-cyan-200" />
                    </span>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search menu..."
                        className="w-full pl-9 pr-4 py-2 text-sm text-white placeholder-cyan-200/70 bg-cyan-700/50 border border-cyan-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:bg-cyan-700 transition-all duration-200"
                    />
                </div>
            </div>

            {/* Navigation Links */}
            <div className="h-full px-3 pb-4 overflow-y-auto flex-1">
                <ul className="space-y-2 font-medium">
                    {matchesQuery('Dashboard') && (
                        <SidebarSingleLink
                            label="Dashboard"
                            href="/dashboard"
                            icon={LayoutDashboard}
                        />
                    )}
                    {matchesQuery('Patients') && (
                        <SidebarSingleLink
                            label="Patients"
                            href="/patients"
                            icon={Users}
                        />
                    )}
                    {matchesQuery('Doctors') && (
                        <SidebarSingleLink
                            label="Doctors"
                            href="/doctors"
                            icon={Stethoscope}
                        />
                    )}
                    {matchesQuery('Tests') && (
                        <SidebarSingleLink
                            label="Tests"
                            href="/tests"
                            icon={TestTubeDiagonal}
                        />
                    )}
                    {matchesQuery('Extra Items') && (
                        <SidebarSingleLink
                            label="Extra Items"
                            href="/test-additional-items"
                            icon={Banknote}
                        />
                    )}
                    {matchesQuery('Bills') && (
                        <SidebarSingleLink
                            label="Bills"
                            href="/bills"
                            icon={ReceiptText}
                        />
                    )}
                    {matchesQuery('Agents') && (
                        <SidebarSingleLink
                            label="Agents"
                            href="/agents"
                            icon={Users}
                        />
                    )}
                    {showCommissions && (
                        <SidebarMultiLevelMenu
                            label="Commissions"
                            icon={HandCoins}
                            submenu={matchesQuery('Commissions') ? commissionSubmenu : filteredCommissionSubmenu}
                        />
                    )}
                    {showReports && (
                        <SidebarMultiLevelMenu
                            label="Reports"
                            icon={BarChart3}
                            submenu={matchesQuery('Reports') ? reportsSubmenu : filteredReportsSubmenu}
                        />
                    )}
                    {matchesQuery('Departments') && (
                        <SidebarSingleLink
                            label="Departments"
                            href="/departments"
                            icon={Building2}
                        />
                    )}
                    {matchesQuery('Settings') && (
                        <SidebarSingleLink
                            label="Settings"
                            href="/settings"
                            icon={Settings}
                        />
                    )}
                </ul>
            </div>
        </aside>
    );
}

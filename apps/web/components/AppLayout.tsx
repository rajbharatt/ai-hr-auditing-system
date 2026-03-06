import Link from 'next/link';
import { Home, Building2, ClipboardList, LayoutDashboard } from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard },
        { name: 'Companies', href: '/companies', icon: Building2 },
        { name: 'Audits', href: '/audits', icon: ClipboardList },
    ];

    return (
        <div className="fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 pt-16 hidden md:block">
            <nav className="mt-5 px-4 space-y-1">
                {menuItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="group flex items-center px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:text-gray-900 hover:bg-gray-50 transition-colors"
                    >
                        <item.icon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                        {item.name}
                    </Link>
                ))}
            </nav>
        </div>
    );
};

const Navbar = () => {
    return (
        <header className="fixed top-0 z-50 w-full bg-white border-b border-gray-200">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                StatAudit
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="flex pt-16">
                <Sidebar />
                <main className="flex-1 md:pl-64">
                    <div className="p-8 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

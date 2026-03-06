import Providers from "@/components/Providers";
import AppLayout from "@/components/AppLayout";
import './globals.css';

export const metadata = {
    title: 'StatAudit - HR Audit Management System',
    description: 'Statutory compliance audit management for Indian companies',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
                <Providers>
                    <AppLayout>
                        {children}
                    </AppLayout>
                </Providers>
            </body>
        </html>
    );
}

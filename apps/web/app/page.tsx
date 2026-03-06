'use client';

import { useCompanies } from '@/hooks/useCompanies';
import { useAudits } from '@/hooks/useAudits';
import { Building2, ClipboardList, TrendingUp, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
    const { companiesQuery } = useCompanies();
    const { auditsQuery } = useAudits();

    const stats = [
        {
            label: 'Active Companies',
            value: companiesQuery.data?.length || 0,
            icon: Building2,
            color: 'text-blue-600',
            bg: 'bg-blue-100',
            href: '/companies'
        },
        {
            label: 'Total Audits',
            value: auditsQuery.data?.length || 0,
            icon: ClipboardList,
            color: 'text-indigo-600',
            bg: 'bg-indigo-100',
            href: '/audits'
        },
        {
            label: 'Pending Reviews',
            value: auditsQuery.data?.filter(a => a.status !== 'COMPLETED').length || 0,
            icon: Clock,
            color: 'text-yellow-600',
            bg: 'bg-yellow-100',
            href: '/audits'
        },
        {
            label: 'Completion Rate',
            value: auditsQuery.data?.length ? Math.round((auditsQuery.data.filter(a => a.status === 'COMPLETED').length / auditsQuery.data.length) * 100) + '%' : '0%',
            icon: TrendingUp,
            color: 'text-green-600',
            bg: 'bg-green-100',
            href: '/audits'
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
                <p className="text-gray-500 mt-2">Here's an overview of your compliance auditing status.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex items-center justify-between">
                            <div className={`${stat.bg} p-2 rounded-lg`}>
                                <stat.icon className={`h-6 w-6 ${stat.color}`} />
                            </div>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-sm font-medium text-gray-500">{stat.label}</h3>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        </div>
                        <Link href={stat.href} className="mt-4 flex items-center text-xs font-semibold text-blue-600 hover:text-blue-700">
                            Details
                            <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Audits */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-gray-900">Recent Audits</h2>
                        <Link href="/audits" className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All</Link>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {auditsQuery.data?.slice(0, 5).map((audit) => (
                            <div key={audit.id} className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <div className="bg-gray-100 p-2 rounded-lg">
                                        <ClipboardList className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-900">{audit.company?.name}</h4>
                                        <p className="text-xs text-gray-500">Period: {audit.audit_month}/{audit.audit_year}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${audit.status === 'COMPLETED' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                        }`}>
                                        {audit.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {!auditsQuery.data?.length && (
                            <div className="p-12 text-center">
                                <p className="text-sm text-gray-500">No recent audits available.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg p-8 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-xl font-bold">Initiate New Audit</h2>
                            <p className="text-blue-100 mt-2 text-sm max-w-xs">Start a new compliance audit batch for any registered company with automated schema attachment.</p>
                            <Link
                                href="/audits/create"
                                className="mt-6 inline-flex items-center px-6 py-2 bg-white text-blue-600 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors shadow-sm"
                            >
                                Get Started
                            </Link>
                        </div>
                        <ClipboardList className="absolute -right-8 -bottom-8 h-48 w-48 text-blue-500/20 rotate-12" />
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Phase 1 Status</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">Database Foundation</p>
                                    <p className="text-xs text-gray-500">PostgreSQL models and migrations ready.</p>
                                </div>
                            </li>
                            <li className="flex items-start space-x-3">
                                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">API Documentation</p>
                                    <p className="text-xs text-gray-500">FastAPI Swagger UI available at /docs.</p>
                                </div>
                            </li>
                            <li className="flex items-start space-x-3">
                                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">Company Management</p>
                                    <p className="text-xs text-gray-500">Full CRUD for statutory entities.</p>
                                </div>
                            </li>
                            <li className="flex items-start space-x-3">
                                <Clock className="h-5 w-5 text-blue-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">Audit Workflow</p>
                                    <p className="text-xs text-gray-500">Batch creation and schema mapping active.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

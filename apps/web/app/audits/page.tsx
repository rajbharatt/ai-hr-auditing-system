'use client';

import { useAudits } from '@/hooks/useAudits';
import { useCompanies } from '@/hooks/useCompanies';
import { ClipboardList, Plus, Search, Calendar, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { format } from 'date-fns';
import { AuditStatus } from '@/types/audit';

const getStatusColor = (status: AuditStatus) => {
    switch (status) {
        case AuditStatus.COMPLETED:
            return 'bg-green-100 text-green-800 border-green-200';
        case AuditStatus.PROCESSING:
            return 'bg-blue-100 text-blue-800 border-blue-200';
        case AuditStatus.READY_FOR_PROCESSING:
            return 'bg-indigo-100 text-indigo-800 border-indigo-200';
        case AuditStatus.DOCUMENTS_PENDING:
            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};

const getStatusIcon = (status: AuditStatus) => {
    switch (status) {
        case AuditStatus.COMPLETED:
            return <CheckCircle2 className="h-4 w-4 mr-1.5" />;
        case AuditStatus.DOCUMENTS_PENDING:
            return <Clock className="h-4 w-4 mr-1.5" />;
        default:
            return <AlertCircle className="h-4 w-4 mr-1.5" />;
    }
};

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export default function AuditsPage() {
    const { auditsQuery } = useAudits();
    const { data: audits, isLoading } = auditsQuery;
    const [searchTerm, setSearchTerm] = useState('');

    const filteredAudits = audits?.filter(audit =>
        audit.company?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (isLoading) return <div className="flex justify-center p-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Audit Dashboard</h1>
                    <p className="text-gray-500 text-sm mt-1">Track and manage statutory compliance audits</p>
                </div>
                <Link
                    href="/audits/create"
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    New Audit Batch
                </Link>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by company name..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Audit Period</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredAudits?.map((audit) => (
                                <tr key={audit.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{audit.company?.name}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                            {monthNames[audit.audit_month - 1]} {audit.audit_year}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(audit.status)}`}>
                                            {getStatusIcon(audit.status)}
                                            {audit.status.replace(/_/g, ' ')}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {format(new Date(audit.created_at), 'dd MMM yyyy')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex items-center justify-end space-x-4">
                                            <Link href={`/audits/${audit.id}/documents`} className="text-indigo-600 hover:text-indigo-900">
                                                Manage Documents
                                            </Link>
                                            <Link href={`/audits/${audit.id}`} className="text-blue-600 hover:text-blue-900">
                                                View Details
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredAudits?.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center">
                                        <ClipboardList className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900">No audits found</h3>
                                        <p className="text-gray-500 mt-1">Start by creating a new audit batch.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

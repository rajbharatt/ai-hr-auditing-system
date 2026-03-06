'use client';

import { useCompanies, useCompany } from '@/hooks/useCompanies';
import { Plus, Building2, Pencil, Trash2, Search, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const CompanyList = () => {
    const { companiesQuery, deleteCompanyMutation } = useCompanies();
    const { data: companies, isLoading, error } = companiesQuery;
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCompanies = companies?.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.pf_number?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this company?')) {
            try {
                await deleteCompanyMutation.mutateAsync(id);
            } catch (err) {
                alert(err instanceof Error ? err.message : 'Failed to delete company');
            }
        }
    };

    if (isLoading) return <div className="flex justify-center p-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;
    if (error) return <div className="p-4 bg-red-50 text-red-600 rounded-md">Error: {(error as Error).message}</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage compliance documents for your clients</p>
                </div>
                <Link
                    href="/companies/create"
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Company
                </Link>
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search companies by name or PF number..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Companies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCompanies?.map((company) => (
                    <div key={company.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="bg-blue-50 p-3 rounded-lg">
                                    <Building2 className="h-6 w-6 text-blue-600" />
                                </div>
                                <div className="flex space-x-2">
                                    <Link
                                        href={`/companies/edit/${company.id}`}
                                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(company.id)}
                                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4">
                                <h3 className="text-lg font-semibold text-gray-900 truncate">{company.name}</h3>
                                <div className="mt-2 space-y-1">
                                    <div className="flex items-center text-sm text-gray-500">
                                        <span className="font-medium mr-2">PF:</span>
                                        {company.pf_number || 'N/A'}
                                    </div>
                                    <div className="flex items-center text-sm text-gray-500">
                                        <span className="font-medium mr-2">ESIC:</span>
                                        {company.esic_number || 'N/A'}
                                    </div>
                                    <div className="flex items-center text-sm text-gray-500">
                                        <span className="font-medium mr-2">State:</span>
                                        {company.pt_state || 'N/A'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-xl flex justify-between items-center">
                            <div className="flex items-center">
                                <div className={`h-2 w-2 rounded-full mr-2 ${company.lwf_applicable ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                <span className="text-xs font-medium text-gray-600">
                                    LWF {company.lwf_applicable ? 'Applicable' : 'N/A'}
                                </span>
                            </div>
                            <Link
                                href={`/audits?company_id=${company.id}`}
                                className="inline-flex items-center text-xs font-semibold text-blue-600 hover:text-blue-700"
                            >
                                View Audits
                                <ExternalLink className="ml-1 h-3 w-3" />
                            </Link>
                        </div>
                    </div>
                ))}

                {filteredCompanies?.length === 0 && (
                    <div className="col-span-full py-12 flex flex-col items-center justify-center bg-white rounded-xl border-2 border-dashed border-gray-300">
                        <Building2 className="h-12 w-12 text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No companies found</h3>
                        <p className="text-gray-500 mt-1">Get started by adding your first company.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CompanyList;

'use client';

import { useAudits } from '@/hooks/useAudits';
import { useCompanies } from '@/hooks/useCompanies';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Loader2, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';

const auditSchema = z.object({
    company_id: z.string().min(1, 'Company is required'),
    audit_month: z.coerce.number().min(1).max(12),
    audit_year: z.coerce.number().min(2000).max(2100),
});

type AuditFormData = z.infer<typeof auditSchema>;

const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' },
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

export default function CreateAuditPage() {
    const router = useRouter();
    const { createAuditMutation } = useAudits();
    const { companiesQuery } = useCompanies();
    const { data: companies } = companiesQuery;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AuditFormData>({
        resolver: zodResolver(auditSchema),
        defaultValues: {
            audit_month: new Date().getMonth() + 1,
            audit_year: currentYear,
        },
    });

    const onSubmit = async (data: AuditFormData) => {
        try {
            await createAuditMutation.mutateAsync(data);
            router.push('/audits');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center space-x-4">
                <Link
                    href="/audits"
                    className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-200"
                >
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Create Audit Batch</h1>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label htmlFor="company_id" className="block text-sm font-medium text-gray-700 mb-1">
                            Select Company *
                        </label>
                        <select
                            id="company_id"
                            {...register('company_id')}
                            className={`block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.company_id ? 'border-red-300' : 'border-gray-300'
                                }`}
                        >
                            <option value="">Choose a company...</option>
                            {companies?.map(company => (
                                <option key={company.id} value={company.id}>{company.name}</option>
                            ))}
                        </select>
                        {errors.company_id && <p className="mt-1 text-sm text-red-600">{errors.company_id.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="audit_month" className="block text-sm font-medium text-gray-700 mb-1">
                                Audit Month *
                            </label>
                            <select
                                id="audit_month"
                                {...register('audit_month')}
                                className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            >
                                {months.map(m => (
                                    <option key={m.value} value={m.value}>{m.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="audit_year" className="block text-sm font-medium text-gray-700 mb-1">
                                Audit Year *
                            </label>
                            <select
                                id="audit_year"
                                {...register('audit_year')}
                                className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            >
                                {years.map(y => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={createAuditMutation.isPending}
                            className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all"
                        >
                            {createAuditMutation.isPending ? (
                                <>
                                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                                    Creating Audit Batch...
                                </>
                            ) : (
                                <>
                                    <ClipboardCheck className="-ml-1 mr-2 h-5 w-5" />
                                    Initiate Audit
                                </>
                            )}
                        </button>
                        <p className="mt-4 text-xs text-gray-500 text-center">
                            On creation, the required document schema will be automatically attached to this audit batch.
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}

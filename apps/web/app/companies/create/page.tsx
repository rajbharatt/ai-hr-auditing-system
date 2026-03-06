'use client';

import { useCompanies } from '@/hooks/useCompanies';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Loader2, Save } from 'lucide-react';
import Link from 'next/link';

const companySchema = z.object({
    name: z.string().min(1, 'Company name is required').max(255),
    pf_number: z.string().optional(),
    esic_number: z.string().optional(),
    pt_state: z.string().optional(),
    lwf_applicable: z.boolean().default(false),
});

type CompanyFormData = z.infer<typeof companySchema>;

export default function CreateCompanyPage() {
    const router = useRouter();
    const { createCompanyMutation } = useCompanies();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CompanyFormData>({
        resolver: zodResolver(companySchema),
        defaultValues: {
            lwf_applicable: false,
        },
    });

    const onSubmit = async (data: CompanyFormData) => {
        try {
            await createCompanyMutation.mutateAsync(data);
            router.push('/companies');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <Link
                        href="/companies"
                        className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-200"
                    >
                        <ArrowLeft className="h-5 w-5 text-gray-600" />
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">Add New Company</h1>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-4">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                Company Name *
                            </label>
                            <div className="mt-1">
                                <input
                                    type="text"
                                    id="name"
                                    {...register('name')}
                                    className={`block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.name ? 'border-red-300' : 'border-gray-300'
                                        }`}
                                    placeholder="e.g. ABC Manufacturing Pvt Ltd"
                                />
                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="pf_number" className="block text-sm font-medium text-gray-700">
                                PF Number
                            </label>
                            <div className="mt-1">
                                <input
                                    type="text"
                                    id="pf_number"
                                    {...register('pf_number')}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="e.g. MH/BAN/12345"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="esic_number" className="block text-sm font-medium text-gray-700">
                                ESIC Number
                            </label>
                            <div className="mt-1">
                                <input
                                    type="text"
                                    id="esic_number"
                                    {...register('esic_number')}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="e.g. 31000123450001001"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-3">
                            <label htmlFor="pt_state" className="block text-sm font-medium text-gray-700">
                                PT State
                            </label>
                            <div className="mt-1">
                                <select
                                    id="pt_state"
                                    {...register('pt_state')}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                >
                                    <option value="">Select State</option>
                                    <option value="Maharashtra">Maharashtra</option>
                                    <option value="Karnataka">Karnataka</option>
                                    <option value="Gujarat">Gujarat</option>
                                    <option value="Tamil Nadu">Tamil Nadu</option>
                                    <option value="Delhi">Delhi</option>
                                </select>
                            </div>
                        </div>

                        <div className="sm:col-span-6">
                            <div className="flex items-start">
                                <div className="flex items-center h-5">
                                    <input
                                        id="lwf_applicable"
                                        type="checkbox"
                                        {...register('lwf_applicable')}
                                        className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                                    />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor="lwf_applicable" className="font-medium text-gray-700">
                                        LWF Applicable
                                    </label>
                                    <p className="text-gray-500">Labor Welfare Fund contributions are applicable for this company.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end space-x-3">
                    <Link
                        href="/companies"
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-white transition-colors"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={createCompanyMutation.isPending}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                    >
                        {createCompanyMutation.isPending ? (
                            <>
                                <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="-ml-1 mr-2 h-4 w-4" />
                                Save Company
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

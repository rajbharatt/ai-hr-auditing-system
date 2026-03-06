'use client';

import { useParams } from 'next/navigation';
import { useDocuments } from '@/hooks/useDocuments';
import { useAudit } from '@/hooks/useAudits';
import { DocumentList } from '@/components/document/DocumentList';
import { DocumentUpload } from '@/components/document/DocumentUpload';
import { ArrowLeft, RefreshCw, FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function AuditDocumentsPage() {
    const params = useParams();
    const auditId = params.auditId as string;
    const { documentsQuery } = useDocuments(auditId);
    const { data: audit, isLoading: auditLoading } = useAudit(auditId);

    const documents = documentsQuery.data || [];

    // Group documents by requirement to show what's missing
    const uploadedRequirementIds = new Set(documents.map(d => d.document_requirement_id));
    const missingRequirements = audit?.required_documents?.filter(
        req => !uploadedRequirementIds.has(req.document_requirement_id)
    ) || [];

    if (auditLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 space-y-4">
                <Loader2 className="animate-spin h-10 w-10 text-blue-600" />
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Loading Audit Data...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-5">
                    <Link
                        href="/audits"
                        className="p-2.5 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-200 hover:shadow-sm"
                    >
                        <ArrowLeft className="h-5 w-5 text-gray-500" />
                    </Link>
                    <div>
                        <div className="flex items-center space-x-2">
                            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Audit Documents</h1>
                            <span className="bg-blue-600 text-[10px] font-black text-white px-2 py-0.5 rounded-full uppercase tracking-widest">
                                DOCS
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 font-bold mt-1">
                            {audit?.company?.name} • <span className="text-blue-600 uppercase tracking-tighter">{audit?.audit_month}/{audit?.audit_year}</span>
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => documentsQuery.refetch()}
                    className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-gray-600 hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                >
                    <RefreshCw className={`h-3.5 w-3.5 mr-2 text-blue-600 ${documentsQuery.isFetching ? 'animate-spin' : ''}`} />
                    REFRESH DASHBOARD
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                        <h2 className="text-lg font-black text-gray-900 flex items-center uppercase tracking-tight">
                            <div className="bg-blue-100 p-1.5 rounded-lg mr-3">
                                <FileText className="h-5 w-5 text-blue-600" />
                            </div>
                            Uploaded Files
                        </h2>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                            {documents.length} ARCHIVED
                        </span>
                    </div>
                    <DocumentList documents={documents} />
                </div>

                <div className="space-y-8">
                    <h2 className="text-lg font-black text-gray-900 flex items-center uppercase tracking-tight border-b border-gray-100 pb-4">
                        <div className="bg-orange-100 p-1.5 rounded-lg mr-3">
                            <AlertCircle className="h-5 w-5 text-orange-600" />
                        </div>
                        Missing Actions
                    </h2>
                    <div className="space-y-5 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar pb-10">
                        {missingRequirements.map(req => (
                            <DocumentUpload
                                key={req.id}
                                auditId={auditId}
                                requirementId={req.document_requirement_id}
                                requirementName={req.document_requirement?.name || 'Compliance File'}
                            />
                        ))}
                        {missingRequirements.length === 0 && (
                            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-2xl p-8 text-center shadow-sm">
                                <div className="bg-white p-3 rounded-full shadow-sm inline-block mb-4">
                                    <CheckCircle2 className="h-10 w-10 text-green-500" />
                                </div>
                                <h3 className="text-sm font-black text-green-900 uppercase tracking-tight">Compliance Secured</h3>
                                <p className="text-xs font-bold text-green-700/70 mt-1 uppercase tracking-tighter">All required documents have been archived for this audit period.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

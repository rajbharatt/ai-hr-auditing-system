'use client';

import { Document } from '@/types/document';
import { DocumentStatus } from './DocumentStatus';
import { FileText, Download, Trash2, Calendar, FileType } from 'lucide-react';
import { format } from 'date-fns';

interface Props {
    documents: Document[];
    onDelete?: (id: string) => void;
}

export const DocumentList = ({ documents, onDelete }: Props) => {
    return (
        <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">File Details</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Type</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Upload Time</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                            <th className="px-6 py-4 text-right text-[10px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {documents.map((doc) => (
                            <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="bg-blue-50 p-2.5 rounded-xl mr-3 group-hover:bg-blue-100 transition-colors">
                                            <FileText className="h-4 w-4 text-blue-600" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-gray-900 truncate max-w-[180px]" title={doc.file_name}>
                                                {doc.file_name}
                                            </div>
                                            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tight mt-0.5">
                                                {doc.mime_type.split('/')[1]?.toUpperCase() || 'FILE'} • {(doc.file_size / (1024 * 1024)).toFixed(2)} MB
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="inline-flex items-center text-[10px] font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded-md border border-gray-200">
                                        <FileType className="h-3 w-3 mr-1.5 text-gray-400" />
                                        {doc.document_type.replace(/_/g, ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500 font-bold">
                                    <div className="flex items-center">
                                        <Calendar className="h-3.5 w-3.5 mr-2 text-gray-300" />
                                        {format(new Date(doc.uploaded_at), 'dd MMM, HH:mm')}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <DocumentStatus status={doc.processing_status} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <div className="flex items-center justify-end space-x-1">
                                        <button className="p-2 hover:bg-white rounded-lg text-gray-400 hover:text-blue-600 transition-all border border-transparent hover:border-gray-200 hover:shadow-sm">
                                            <Download className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => onDelete?.(doc.id)}
                                            className="p-2 hover:bg-white rounded-lg text-gray-400 hover:text-red-500 transition-all border border-transparent hover:border-gray-200 hover:shadow-sm"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {documents.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-16 text-center">
                                    <div className="flex flex-col items-center">
                                        <div className="bg-gray-50 p-4 rounded-full mb-3">
                                            <FileText className="h-8 w-8 text-gray-300" />
                                        </div>
                                        <p className="text-sm text-gray-500 font-bold">No documents uploaded yet.</p>
                                        <p className="text-xs text-gray-400 mt-1 uppercase tracking-tight">Start by uploading missing compliance files.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

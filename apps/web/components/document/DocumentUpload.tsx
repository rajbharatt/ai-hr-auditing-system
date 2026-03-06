'use client';

import { useState } from 'react';
import { useDocuments } from '@/hooks/useDocuments';
import { Upload, X, FileText, Loader2, CheckCircle } from 'lucide-react';

interface Props {
    auditId: string;
    requirementId: number;
    requirementName: string;
    onSuccess?: () => void;
}

export const DocumentUpload = ({ auditId, requirementId, requirementName, onSuccess }: Props) => {
    const [file, setFile] = useState<File | null>(null);
    const { uploadMutation } = useDocuments(auditId);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        try {
            await uploadMutation.mutateAsync({
                auditId,
                documentRequirementId: requirementId,
                file
            });
            setFile(null);
            onSuccess?.();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold text-gray-900">{requirementName}</h4>
                {uploadMutation.isSuccess && (
                    <span className="flex items-center text-[10px] text-green-600 font-bold uppercase tracking-wider">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Uploaded
                    </span>
                )}
            </div>

            {!file ? (
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl py-6 px-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all group">
                    <div className="bg-gray-50 p-2 rounded-full group-hover:bg-blue-100 transition-colors">
                        <Upload className="h-6 w-6 text-gray-400 group-hover:text-blue-500" />
                    </div>
                    <span className="text-sm text-gray-600 font-semibold mt-3">Click to upload</span>
                    <span className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-tight">PDF, Excel, IMAGES • Max 20MB</span>
                    <input type="file" className="hidden" onChange={handleFileChange} />
                </label>
            ) : (
                <div className="space-y-4">
                    <div className="flex items-center justify-between bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                        <div className="flex items-center overflow-hidden">
                            <div className="bg-white p-2 rounded-lg shadow-sm mr-3 flex-shrink-0">
                                <FileText className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="truncate">
                                <p className="text-sm font-bold text-gray-900 truncate">{file.name}</p>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setFile(null)}
                            className="p-1.5 hover:bg-white hover:shadow-sm rounded-full text-gray-400 hover:text-red-500 transition-all"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    <button
                        onClick={handleUpload}
                        disabled={uploadMutation.isPending}
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all active:scale-95"
                    >
                        {uploadMutation.isPending ? (
                            <>
                                <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                                Uploading...
                            </>
                        ) : (
                            'Submit Document'
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};

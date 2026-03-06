import { DocumentStatus as Status } from '@/types/document';
import { CheckCircle2, Clock, AlertCircle, Loader2 } from 'lucide-react';

interface Props {
    status: Status;
}

export const DocumentStatus = ({ status }: Props) => {
    switch (status) {
        case Status.PROCESSED:
            return (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-100 text-green-700">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Processed
                </span>
            );
        case Status.PROCESSING:
            return (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
                    <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                    Processing
                </span>
            );
        case Status.QUEUED:
            return (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-700 border border-indigo-200">
                    <Clock className="h-3 w-3 mr-1" />
                    Queued
                </span>
            );
        case Status.FAILED:
            return (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Failed
                </span>
            );
        default:
            return (
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                    Uploaded
                </span>
            );
    }
};

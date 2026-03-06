import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { documentService } from '../services/documentService';

export const useDocuments = (auditId?: string) => {
    const queryClient = useQueryClient();

    const documentsQuery = useQuery({
        queryKey: ['documents', auditId],
        queryFn: () => (auditId ? documentService.getDocumentsByAuditId(auditId) : Promise.resolve([])),
        enabled: !!auditId,
        refetchInterval: (query) => {
            // Poll if any document is processing
            const hasProcessing = query.state.data?.some(
                doc => doc.processing_status === 'PROCESSING' || doc.processing_status === 'QUEUED'
            );
            return hasProcessing ? 3000 : false;
        }
    });

    const uploadMutation = useMutation({
        mutationFn: ({
            auditId,
            documentRequirementId,
            file
        }: {
            auditId: string;
            documentRequirementId: number;
            file: File
        }) => documentService.uploadDocument(auditId, documentRequirementId, file),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['documents', auditId] });
        },
    });

    return {
        documentsQuery,
        uploadMutation,
    };
};

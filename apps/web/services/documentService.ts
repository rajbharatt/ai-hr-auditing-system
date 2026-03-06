import apiClient from './apiClient';
import { Document } from '../types/document';

export const documentService = {
    uploadDocument: async (
        auditId: string,
        documentRequirementId: number,
        file: File
    ): Promise<Document> => {
        const formData = new FormData();
        formData.append('audit_id', auditId);
        formData.append('document_requirement_id', documentRequirementId.toString());
        formData.append('file', file);

        return apiClient.post('/documents/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },

    getDocumentsByAuditId: async (auditId: string): Promise<Document[]> => {
        return apiClient.get(`/documents/audit/${auditId}`);
    },

    deleteDocument: async (id: string): Promise<void> => {
        return apiClient.delete(`/documents/${id}`);
    },
};

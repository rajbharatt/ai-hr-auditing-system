import apiClient from './apiClient';
import { AuditBatch, AuditBatchCreate } from '../types/audit';

const auditService = {
    getAll: (): Promise<AuditBatch[]> => apiClient.get('/audits'),
    getById: (id: string): Promise<AuditBatch> => apiClient.get(`/audits/${id}`),
    create: (data: AuditBatchCreate): Promise<AuditBatch> => apiClient.post('/audits', data),
};

export default auditService;

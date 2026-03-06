import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import auditService from '../services/auditService';
import { AuditBatchCreate } from '../types/audit';

export const useAudits = () => {
    const queryClient = useQueryClient();

    const auditsQuery = useQuery({
        queryKey: ['audits'],
        queryFn: auditService.getAll,
    });

    const createAuditMutation = useMutation({
        mutationFn: auditService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['audits'] });
        },
    });

    return {
        auditsQuery,
        createAuditMutation,
    };
};

export const useAudit = (id: string) => {
    return useQuery({
        queryKey: ['audits', id],
        queryFn: () => auditService.getById(id),
        enabled: !!id,
    });
};

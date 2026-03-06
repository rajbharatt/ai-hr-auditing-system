import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import companyService from '../services/companyService';
import { CompanyCreate, CompanyUpdate } from '../types/company';

export const useCompanies = () => {
    const queryClient = useQueryClient();

    const companiesQuery = useQuery({
        queryKey: ['companies'],
        queryFn: companyService.getAll,
    });

    const createCompanyMutation = useMutation({
        mutationFn: companyService.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['companies'] });
        },
    });

    const updateCompanyMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: CompanyUpdate }) =>
            companyService.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['companies'] });
        },
    });

    const deleteCompanyMutation = useMutation({
        mutationFn: companyService.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['companies'] });
        },
    });

    return {
        companiesQuery,
        createCompanyMutation,
        updateCompanyMutation,
        deleteCompanyMutation,
    };
};

export const useCompany = (id: string) => {
    return useQuery({
        queryKey: ['companies', id],
        queryFn: () => companyService.getById(id),
        enabled: !!id,
    });
};

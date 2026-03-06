import apiClient from './apiClient';
import { Company, CompanyCreate, CompanyUpdate } from '../types/company';

const companyService = {
    getAll: (): Promise<Company[]> => apiClient.get('/companies'),
    getById: (id: string): Promise<Company> => apiClient.get(`/companies/${id}`),
    create: (data: CompanyCreate): Promise<Company> => apiClient.post('/companies', data),
    update: (id: string, data: CompanyUpdate): Promise<Company> => apiClient.patch(`/companies/${id}`, data),
    delete: (id: string): Promise<void> => apiClient.delete(`/companies/${id}`),
};

export default companyService;

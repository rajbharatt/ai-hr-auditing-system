export interface Company {
    id: string;
    name: string;
    pf_number?: string;
    esic_number?: string;
    pt_state?: string;
    lwf_applicable: boolean;
    created_at: string;
    updated_at?: string;
}

export interface CompanyCreate {
    name: string;
    pf_number?: string;
    esic_number?: string;
    pt_state?: string;
    lwf_applicable: boolean;
}

export interface CompanyUpdate extends Partial<CompanyCreate> { }

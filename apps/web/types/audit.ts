export enum AuditStatus {
    CREATED = 'CREATED',
    DOCUMENTS_PENDING = 'DOCUMENTS_PENDING',
    READY_FOR_PROCESSING = 'READY_FOR_PROCESSING',
    PROCESSING = 'PROCESSING',
    COMPLETED = 'COMPLETED',
}

export enum AuditDocumentStatus {
    PENDING = 'PENDING',
    UPLOADED = 'UPLOADED',
    VERIFIED = 'VERIFIED',
}

export interface DocumentRequirement {
    id: number;
    name: string;
    document_code: string;
    description?: string;
    required: boolean;
}

export interface AuditRequiredDocument {
    id: string;
    audit_id: string;
    document_requirement_id: number;
    status: AuditDocumentStatus;
    document_requirement?: DocumentRequirement;
}

export interface AuditBatch {
    id: string;
    company_id: string;
    audit_month: number;
    audit_year: number;
    status: AuditStatus;
    created_at: string;
    company?: {
        name: string;
    };
    required_documents?: AuditRequiredDocument[];
}

export interface AuditBatchCreate {
    company_id: string;
    audit_month: number;
    audit_year: number;
}

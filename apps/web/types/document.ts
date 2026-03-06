export enum DocumentType {
    ATTENDANCE_REGISTER = 'ATTENDANCE_REGISTER',
    SALARY_SHEET = 'SALARY_SHEET',
    PF_ECR = 'PF_ECR',
    PF_CHALLAN = 'PF_CHALLAN',
    ESIC_REPORT = 'ESIC_REPORT',
    BANK_PAYMENT_PROOF = 'BANK_PAYMENT_PROOF',
    UNKNOWN = 'UNKNOWN',
}

export enum DocumentStatus {
    UPLOADED = 'UPLOADED',
    QUEUED = 'QUEUED',
    PROCESSING = 'PROCESSING',
    PROCESSED = 'PROCESSED',
    FAILED = 'FAILED',
}

export interface Document {
    id: string;
    audit_id: string;
    document_requirement_id: number;
    file_name: string;
    file_path: string;
    file_size: number;
    mime_type: string;
    document_type: DocumentType;
    upload_status: DocumentStatus;
    processing_status: DocumentStatus;
    uploaded_at: string;
    processed_at?: string;
}

export interface DocumentMetadata {
    id: number;
    document_id: string;
    key: string;
    value: string;
}

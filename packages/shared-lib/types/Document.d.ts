export interface DocumentResource {
    Attachments: string[];
    Contributors: Contributor[];
    CreatedAt: string;
    ID: string;
    Title: string;
    UpdatedAt: string;
    Version: string;
}
export interface Contributor {
    ID: string;
    Name: string;
}

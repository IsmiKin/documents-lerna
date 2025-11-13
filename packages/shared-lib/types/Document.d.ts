export type DocumentResourceList = DocumentResource[];
export interface DocumentResource {
    Attachments: string[];
    Contributors: Contributor[];
    CreatedAt: Date;
    ID: string;
    Title: string;
    UpdatedAt: Date;
    Version: string;
}
export interface Contributor {
    ID: string;
    Name: string;
}

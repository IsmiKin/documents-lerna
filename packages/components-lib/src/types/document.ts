import { DocumentResource } from '@workspace/shared-lib';

export type DocumentItem = Omit<DocumentResource, 'UpdatedAt'> ;

export type DocumentList = DocumentItem[];

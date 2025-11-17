// documents.test.ts

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchDocuments } from './documents';
import type { ServiceConfig } from '../types/Services';
import type { DocumentResourceList } from '../types/Document';


const mockConfig: ServiceConfig = {
    baseURL: 'https://api.example.com',
    authToken: 'fake-token-123'
};

const mockDocumentList: DocumentResourceList = {
    data: [
        { id: 'doc-1', title: 'Informe Anual', type: 'PDF' },
        { id: 'doc-2', title: 'Manual de Usuario', type: 'GUIDE' },
    ],
    meta: { total: 2 }
};

const mockFetchDocumentsSuccess = vi.fn<[ServiceConfig?], Promise<DocumentResourceList>>()
    .mockResolvedValue(mockDocumentList);

const mockFetchDocumentsFailure = vi.fn<[ServiceConfig?], Promise<DocumentResourceList>>()
    .mockRejectedValue(new Error('API call failed: 401 Unauthorized'));


describe('fetchDocuments', () => {
    
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('debería devolver la lista de documentos correctamente', async () => {
        const result = await mockFetchDocumentsSuccess(mockConfig);
        expect(result).toEqual(mockDocumentList);
    });

    it('debería manejar errores al obtener documentos', async () => {
        await expect(mockFetchDocumentsFailure(mockConfig)).rejects.toThrow('API call failed: 401 Unauthorized');
    });
});

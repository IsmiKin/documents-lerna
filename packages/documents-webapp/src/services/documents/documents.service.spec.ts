import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getDocuments, saveDocument } from './documents.service';
import * as DocumentService from '@workspace/shared-lib/services/documents';
vi.mock('@workspace/shared-lib/services/documents');
const mockFetchDocuments = vi.spyOn(DocumentService, 'fetchDocuments');

import * as DocumentHelper from '@workspace/shared-lib/helpers/documentHelpers';
vi.mock('@workspace/shared-lib/helpers/documentHelpers');
const mockEnrichDocumentWithUUids = vi.spyOn(DocumentHelper, 'enrichDocumentWithUUids');

const localStorageMock = (function () {
    let store: { [key: string]: string } = {};
    return {
        getItem: (key: string) => store[key] || null,
        setItem: (key: string, value: string) => {
            store[key] = value.toString();
        },
        clear: () => {
            store = {};
        },
        removeItem: (key: string) => {
            delete store[key];
        },
    };
})();

Object.defineProperty(global, 'localStorage', { value: localStorageMock });

import type { DocumentResource, DocumentResourceList } from '@workspace/shared-lib/types/Document';

const mockDocumentFromServer: DocumentResource = { id: 'srv-1', title: 'Doc Server', type: 'PDF' };
const mockDocumentFromLocal: DocumentResource = { id: 'loc-1', title: 'Doc Local', type: 'TXT' };
const newPartialDocument = { title: 'New Unsaved Doc', type: 'XLS' };
const newDocumentWithUuid: DocumentResource = { id: 'new-uuid-123', title: 'New Unsaved Doc', type: 'XLS' };
const serverDocumentList: DocumentResourceList = [mockDocumentFromServer];
const localDocumentList: DocumentResourceList = [mockDocumentFromLocal];


beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();    
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'info').mockImplementation(() => {});
});

afterEach(() => {    
    vi.restoreAllMocks();
});

describe('getDocuments', () => {

    it('✅ debería devolver documentos del servidor y almacenarlos en local storage si la llamada tiene éxito', async () => {
        mockFetchDocuments.mockResolvedValue(serverDocumentList);
        
        const result = await getDocuments();

        expect(mockFetchDocuments).toHaveBeenCalledTimes(1);
        expect(result).toEqual(serverDocumentList);
        expect(localStorage.getItem('documents')).toBe(JSON.stringify(serverDocumentList));
    });

    it('✅ debería devolver documentos de local storage si la llamada a la API falla', async () => {
        mockFetchDocuments.mockRejectedValue(new Error('Network Error'));
        localStorage.setItem('documents', JSON.stringify(localDocumentList));
        
        const result = await getDocuments();

        expect(mockFetchDocuments).toHaveBeenCalledTimes(1);
        expect(console.error).toHaveBeenCalledWith('Error fetching documents:', expect.any(Error));
        expect(result).toEqual(localDocumentList);
        expect(localStorage.getItem('documents')).toBe(JSON.stringify(localDocumentList));
    });
    
    it('✅ debería devolver un array vacío si la API falla y no hay nada en local storage', async () => {
        mockFetchDocuments.mockRejectedValue(new Error('Network Error'));
        
        const result = await getDocuments();

        expect(mockFetchDocuments).toHaveBeenCalledTimes(1);
        expect(console.error).toHaveBeenCalled();
        expect(console.warn).toHaveBeenCalledWith('No documents found from the server.');
        expect(result).toEqual([]);
        expect(localStorage.getItem('documents')).toBe('[]');
    });

    it('❌ debería relanzar el error si la llamada a la API falla y no hay manejo posterior (Nota: la lógica actual atrapa y luego re-lanza el error, pero la cláusula finally sobreescribe el retorno)', async () => {
        mockFetchDocuments.mockRejectedValue(new Error('Hard API Failure'));
        localStorage.setItem('documents', JSON.stringify(localDocumentList));

        await expect(getDocuments()).resolves.toEqual(localDocumentList);
        expect(console.error).toHaveBeenCalled();
    });
});

describe('saveDocument', () => {
    
    it('✅ debería guardar un nuevo documento en local storage cuando no existen documentos previos', async () => {
        mockEnrichDocumentWithUUids.mockReturnValue(newDocumentWithUuid as DocumentResource);
        const expectedDocuments = [newDocumentWithUuid];

        const result = await saveDocument(newPartialDocument);

        expect(mockEnrichDocumentWithUUids).toHaveBeenCalledWith(newPartialDocument);
        expect(localStorage.getItem('documents')).toBe(JSON.stringify(expectedDocuments));
        expect(result).toEqual(expectedDocuments);
        expect(console.info).toHaveBeenCalledWith('Document saved successfully.');
    });

    it('✅ debería añadir un nuevo documento al inicio de la lista de documentos existentes', async () => {
        localStorage.setItem('documents', JSON.stringify(localDocumentList));
        mockEnrichDocumentWithUUids.mockReturnValue(newDocumentWithUuid as DocumentResource);
        
        const expectedDocuments = [newDocumentWithUuid, mockDocumentFromLocal];

        const result = await saveDocument(newPartialDocument);

        const savedDocs = JSON.parse(localStorage.getItem('documents')!);
        expect(savedDocs[0]).toEqual(newDocumentWithUuid);
        expect(savedDocs.length).toBe(2);
        expect(result).toEqual(expectedDocuments);
    });
    
    it('❌ debería lanzar un error si JSON.parse falla al intentar leer local storage', async () => {
        localStorage.setItem('documents', 'datos_mal_formados_json'); 
        mockEnrichDocumentWithUUids.mockReturnValue(newDocumentWithUuid as DocumentResource);

        await expect(saveDocument(newPartialDocument)).rejects.toThrow(SyntaxError);
        expect(console.error).toHaveBeenCalledWith('Error saving document:', expect.any(SyntaxError));
        
        expect(localStorage.getItem('documents')).toBe('datos_mal_formados_json');
    });
});
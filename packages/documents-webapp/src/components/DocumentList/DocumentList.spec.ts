import { describe, it, expect, beforeEach } from 'vitest';
import { setupDocumentList } from './DocumentList';
import type { DocumentResourceList } from '@workspace/shared-lib/types/Document';

const mockDocuments: DocumentResourceList = [
    { 
        ID: '1', 
        Title: 'Annual Report', 
        Version: '1.0',
        Attachments: [],
        Contributors: [],
        CreatedAt: new Date('2024-01-01'),
        UpdatedAt: new Date('2024-01-01')
    },
    { 
        ID: '2', 
        Title: 'Marketing Guide', 
        Version: '2.0',
        Attachments: [],
        Contributors: [],
        CreatedAt: new Date('2024-01-02'),
        UpdatedAt: new Date('2024-01-02')
    },
];

let mockContainer: HTMLDivElement;

beforeEach(() => {
    mockContainer = document.createElement('div');
});

describe('setupDocumentList', () => {

    it('should set the "documents" attribute on the container', () => {
        setupDocumentList(mockContainer, mockDocuments);

        expect(mockContainer.hasAttribute('documents')).toBe(true);
    });

    it('should store the document list as a JSON string in the "documents" attribute', () => {
        setupDocumentList(mockContainer, mockDocuments);

        const expectedJson = JSON.stringify(mockDocuments);
        const actualAttributeValue = mockContainer.getAttribute('documents');

        expect(actualAttributeValue).toBe(expectedJson);
    });

    it('should handle an empty document list correctly by storing an empty array JSON string', () => {
        const emptyDocuments: DocumentResourceList = [];
        setupDocumentList(mockContainer, emptyDocuments);

        const expectedJson = '[]';
        const actualAttributeValue = mockContainer.getAttribute('documents');

        expect(actualAttributeValue).toBe(expectedJson);
    });

    it('should correctly handle documents with special characters in properties', () => {
        const documentsWithSpecialChars: DocumentResourceList = [
            { 
                ID: '3', 
                Title: 'Q&A Document "with quotes"', 
                Version: '1.0',
                Attachments: [],
                Contributors: [],
                CreatedAt: new Date('2024-01-03'),
                UpdatedAt: new Date('2024-01-03')
            }
        ];
        setupDocumentList(mockContainer, documentsWithSpecialChars);

        const expectedJson = JSON.stringify(documentsWithSpecialChars);
        const actualAttributeValue = mockContainer.getAttribute('documents');

        expect(actualAttributeValue).toBe(expectedJson);
        expect(actualAttributeValue).toContain('\\"with quotes\\"');
    });
});
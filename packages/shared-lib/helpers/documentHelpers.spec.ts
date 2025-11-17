import { describe, it, expect } from 'vitest';
import { generateDocumentWithDefaults, enrichDocumentWithUUids, generateUniqueId } from './documentHelpers';

describe('generateDocumentWithDefaults', () => {
    it('should fill missing fields with defaults', () => {
        const partialDoc = { Title: 'Test Doc' };
        const result = generateDocumentWithDefaults(partialDoc);

        expect(result.ID).toBeDefined();
        expect(result.Title).toBe('Test Doc');
        expect(result.Version).toBe('0.1.0');
        expect(result.Contributors).toEqual([]);
        expect(result.Attachments).toEqual([]);
        expect(result.CreatedAt).toBeInstanceOf(Date);
        expect(result.UpdatedAt).toBeInstanceOf(Date);
    });

    it('should use provided fields if present', () => {
        const now = new Date();
        const doc = {
            ID: 'custom-id',
            Title: 'Custom Title',
            Version: '1.2.3',
            Contributors: [{ ID: 'c1', Name: 'Alice' }],
            Attachments: [{ ID: 'a1', Name: 'file.pdf' }],
            CreatedAt: now,
            UpdatedAt: now,
        };
        const result = generateDocumentWithDefaults(doc);

        expect(result.ID).toBe('custom-id');
        expect(result.Title).toBe('Custom Title');
        expect(result.Version).toBe('1.2.3');
        expect(result.Contributors).toEqual(doc.Contributors);
        expect(result.Attachments).toEqual(doc.Attachments);
        expect(result.CreatedAt).toBe(now);
        expect(result.UpdatedAt).toBe(now);
    });
});

describe('enrichDocumentWithUUids', () => {
    it('should assign new UUIDs to document and contributors', () => {
        const doc = {
            Title: 'Doc',
            Version: '1.0.0',
            Contributors: [
                { Name: 'Alice' },
                { Name: 'Bob' }
            ],
            Attachments: [],
        };
        const result = enrichDocumentWithUUids(doc);

        expect(result.ID).toMatch(
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );
        expect(result.Contributors.length).toBe(2);
        result.Contributors.forEach(contributor => {
            expect(contributor.ID).toMatch(
                /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
            );
            expect(contributor.Name).toBeDefined();
        });
    });

    it('should fill missing Attachments, CreatedAt, UpdatedAt', () => {
        const doc = {
            Title: 'Doc',
            Version: '1.0.0',
            Contributors: [{ Name: 'Alice' }],
        };
        const result = enrichDocumentWithUUids(doc);

        expect(result.Attachments).toEqual([]);
        expect(result.CreatedAt).toBeInstanceOf(Date);
        expect(result.UpdatedAt).toBeInstanceOf(Date);
    });
});

describe('generateUniqueId', () => {
    it('should generate a valid UUID v4', () => {
        const id = generateUniqueId();
        expect(id).toMatch(
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );
    });

    it('should generate unique values', () => {
        const id1 = generateUniqueId();
        const id2 = generateUniqueId();
        expect(id1).not.toBe(id2);
    });
});
import { parseDocuments } from './documents';
import type { DocumentList } from '../../../types/document';

describe('parseDocuments', () => {
    it('should return an empty array if input is empty', () => {
        expect(parseDocuments('')).toEqual([]);
    });

    it('should parse a valid documents JSON string', () => {
        const input = JSON.stringify([
            { Id: 1, Name: 'Doc1', CreatedAt: '2024-06-01T12:00:00Z' },
            { Id: 2, Name: 'Doc2', CreatedAt: '2024-06-02T12:00:00Z' }
        ]);
        const result = parseDocuments(input);
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBe(2);
        expect(result[0].Id).toBe(1);
        expect(result[0].Name).toBe('Doc1');
        expect(result[0].CreatedAt instanceof Date).toBe(true);
        expect(result[0].CreatedAt.toISOString()).toBe('2024-06-01T12:00:00.000Z');
    });

    it('should return an empty array and log error for invalid JSON', () => {
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        const result = parseDocuments('invalid json');
        expect(result).toEqual([]);
        expect(consoleErrorSpy).toHaveBeenCalledWith(
            expect.stringContaining('Failed to parse documents prop:'),
            expect.any(Error)
        );
        consoleErrorSpy.mockRestore();
    });

    it('should handle documents with missing CreatedAt gracefully', () => {
        const input = JSON.stringify([
            { Id: 1, Name: 'Doc1' }
        ]);
        const result = parseDocuments(input);
        expect(result[0].CreatedAt instanceof Date).toBe(false);
    });
});

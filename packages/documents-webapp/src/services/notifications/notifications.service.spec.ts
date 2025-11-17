import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { 
    getNotificationsChannel, 
    getCurrentNotificationsCardinal, 
    setCurrentNotificationsCardinal 
} from './notifications.service'; // Adjust path as necessary

// Mock external dependencies
import * as NotificationsService from '@workspace/shared-lib/services/notifications';
vi.mock('@workspace/shared-lib/services/notifications');

// --- Mock Implementations ---

// Mock WebSocket class to simulate browser environment
class MockWebSocket {
    public onopen: (() => void) | null = null;
    public onclose: (() => void) | null = null;
    public close = vi.fn();
    
    constructor(url: string) {
        // The constructor expects a URL, but we don't use it here.
    }
}

// Mock getNotificationsWS to return a controlled WebSocket instance
const mockGetNotificationsWS = vi.spyOn(NotificationsService, 'getNotificationsWS').mockImplementation(() => {
    return new (MockWebSocket as any)('ws://mock-url');
});

// Mock localStorage utility
const localStorageMock = (function () {
    let store: { [key: string]: string } = {};
    return {
        getItem: vi.fn((key: string) => store[key] || null),
        setItem: vi.fn((key: string, value: string) => {
            store[key] = value.toString();
        }),
        clear: vi.fn(() => {
            store = {};
        }),
    };
})();

Object.defineProperty(global, 'localStorage', { value: localStorageMock });

// --- Test Suite Setup ---

beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.clear();
    // Silence console logs for WebSocket events during testing
    vi.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
    vi.restoreAllMocks();
});

// ====================================================================
// getNotificationsChannel Tests
// ====================================================================

describe('getNotificationsChannel', () => {

    it('should call the external service to establish the WebSocket connection', () => {
        getNotificationsChannel();

        expect(mockGetNotificationsWS).toHaveBeenCalledTimes(1);
        expect(mockGetNotificationsWS).toHaveBeenCalledWith(expect.any(Object));
    });

    it('should return a WebSocket instance', () => {
        const ws = getNotificationsChannel();

        expect(ws).toBeInstanceOf(MockWebSocket);
    });

    it('should define the onopen handler on the returned WebSocket instance', () => {
        const ws = getNotificationsChannel();

        expect(ws.onopen).not.toBeNull();
        if (ws.onopen) {
            ws.onopen();
            expect(console.log).toHaveBeenCalledWith('WebSocket connection established for notifications.');
        }
    });

    it('should define the onclose handler on the returned WebSocket instance', () => {
        const ws = getNotificationsChannel();

        expect(ws.onclose).not.toBeNull();
        if (ws.onclose) {
            ws.onclose();
            expect(console.log).toHaveBeenCalledWith('WebSocket connection closed for notifications.');
        }
    });
});

// ====================================================================
// getCurrentNotificationsCardinal Tests
// ====================================================================

describe('getCurrentNotificationsCardinal', () => {

    it('should return 0 when no "notifications" item is found in localStorage', () => {
        localStorageMock.getItem.mockReturnValue(null);

        const result = getCurrentNotificationsCardinal();

        expect(localStorageMock.getItem).toHaveBeenCalledWith('notifications');
        expect(result).toBe(0);
    });

    it('should return 0 when the "notifications" item in localStorage is NaN or invalid', () => {
        localStorageMock.getItem.mockReturnValue('not-a-number');

        const result = getCurrentNotificationsCardinal();

        expect(localStorageMock.getItem).toHaveBeenCalledWith('notifications');
        expect(result).toBe(0);
    });

    it('should return the correct number when a valid cardinality is found in localStorage', () => {
        localStorageMock.getItem.mockReturnValue('15');

        const result = getCurrentNotificationsCardinal();

        expect(localStorageMock.getItem).toHaveBeenCalledWith('notifications');
        expect(result).toBe(15);
    });
});

// ====================================================================
// setCurrentNotificationsCardinal Tests
// ====================================================================

describe('setCurrentNotificationsCardinal', () => {

    it('should store the provided number as a string in localStorage under the "notifications" key', () => {
        setCurrentNotificationsCardinal(42);

        expect(localStorageMock.setItem).toHaveBeenCalledWith('notifications', '42');
    });

    it('should correctly handle and store a cardinality of 0', () => {
        setCurrentNotificationsCardinal(0);

        expect(localStorageMock.setItem).toHaveBeenCalledWith('notifications', '0');
    });

    it('should correctly handle and store a large number', () => {
        setCurrentNotificationsCardinal(9999);

        expect(localStorageMock.setItem).toHaveBeenCalledWith('notifications', '9999');
    });
});
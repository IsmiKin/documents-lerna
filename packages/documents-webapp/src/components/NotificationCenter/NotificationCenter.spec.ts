import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { setupNotificationCenter } from './NotificationCenter';

// --- Mocking Dependencies ---

// Mock the entire notifications service module
import * as NotificationService from '../../services/notifications/notifications.service';
vi.mock('../../services/notifications/notifications.service');

// Spy on the service functions we use
const mockSetCardinal = vi.spyOn(NotificationService, 'setCurrentNotificationsCardinal');
const mockGetCardinal = vi.spyOn(NotificationService, 'getCurrentNotificationsCardinal');
const mockGetChannel = vi.spyOn(NotificationService, 'getNotificationsChannel');

// Mock WebSocket class and instance to allow simulating events
class MockWebSocket {
    public onmessage: ((event: MessageEvent) => void) | null = null;
    public onerror: ((error: unknown) => void) | null = null;
    public close = vi.fn();
    public readyState = 1; // Simulate open state
    public url: string;
    
    constructor(url: string) {
        this.url = url;
    }
    
    // Helper to simulate receiving a message
    public simulateMessage(data: string) {
        if (this.onmessage) {
            this.onmessage(new MessageEvent('message', { data }));
        }
    }

    // Helper to simulate an error
    public simulateError(error: unknown) {
        if (this.onerror) {
            this.onerror(error);
        }
    }
}

// Ensure getNotificationsChannel returns a new MockWebSocket instance
let mockWsInstance: MockWebSocket;
mockGetChannel.mockImplementation(() => {
    mockWsInstance = new (MockWebSocket as any)('ws://mock-notifications');
    return mockWsInstance as any;
});

// --- Test Suite Setup ---

// Mock HTMLDivElement
let mockContainer: HTMLDivElement;

beforeEach(() => {
    vi.clearAllMocks();
    mockContainer = document.createElement('div');
    // Silence console logs for testing
    vi.spyOn(console, 'info').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
    vi.restoreAllMocks();
});

// ====================================================================
// setupNotificationCenter Tests
// ====================================================================

describe('setupNotificationCenter', () => {

    it('should initialize the notification cardinal to 0 upon setup', () => {
        setupNotificationCenter(mockContainer);

        expect(mockSetCardinal).toHaveBeenCalledWith(0);
        expect(mockSetCardinal).toHaveBeenCalledBefore(mockGetChannel);
    });

    it('should establish a new WebSocket channel', () => {
        setupNotificationCenter(mockContainer);

        expect(mockGetChannel).toHaveBeenCalledTimes(1);
    });

    it('should update the notification cardinal when a message is received', () => {
        // Arrange: Start with 5 existing notifications
        mockGetCardinal.mockReturnValue(5);
        setupNotificationCenter(mockContainer);

        // Act: Simulate two incoming messages
        mockWsInstance.simulateMessage('Notification 1');
        
        // Assert after first message: Cardinal should be 6
        expect(mockSetCardinal).toHaveBeenCalledWith(6);
        expect(mockContainer.getAttribute('notificationsCardinal')).toBe('6');
        expect(console.info).toHaveBeenCalledWith('New notification received:', 'Notification 1');

        // Act: Simulate a second incoming message
        mockGetCardinal.mockReturnValue(6); // Simulate the service updating the cardinal
        mockWsInstance.simulateMessage('Notification 2');

        // Assert after second message: Cardinal should be 7
        expect(mockSetCardinal).toHaveBeenCalledWith(7);
        expect(mockContainer.getAttribute('notificationsCardinal')).toBe('7');
    });
    
    it('should set the container attribute with the new cardinal value after receiving a message', () => {
        // Arrange: Start with 0 existing notifications
        mockGetCardinal.mockReturnValue(0);
        setupNotificationCenter(mockContainer);
        
        // Act: Simulate receiving a message
        mockWsInstance.simulateMessage('Test Notification');

        // Assert: Container attribute is set correctly
        expect(mockContainer.getAttribute('notificationsCardinal')).toBe('1');
    });

    it('should handle and log a WebSocket error', () => {
        setupNotificationCenter(mockContainer);
        const mockError = { code: 1006, message: 'Connection dropped' };
        
        // Act: Simulate a WebSocket error
        mockWsInstance.simulateError(mockError);

        // Assert: The error is logged to the console
        expect(console.error).toHaveBeenCalledWith('WebSocket error:', mockError);
        
        // Assert: The cardinal update logic is NOT called
        expect(mockGetCardinal).not.toHaveBeenCalledAfter(mockGetChannel);
        expect(mockSetCardinal).toHaveBeenCalledTimes(1); // Only the initial setup call
    });
});
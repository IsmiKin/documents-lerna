import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getNotificationsWS } from './notifications';
import type { ServiceConfig } from '../types/Services';
import { PROTOCOLS, ENTITIES } from '../constants/index';

// Mock WebSocket
class MockWebSocket {
    url: string;
    
    constructor(url: string) {
        this.url = url;
    }
}

global.WebSocket = MockWebSocket as any;

describe('getNotificationsWS', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('debería crear una conexión WebSocket con la configuración por defecto', () => {
        const ws = getNotificationsWS();
        
        expect(ws).toBeInstanceOf(MockWebSocket);
        expect(ws.url).toBe(`${PROTOCOLS.WS}://localhost:9090/${ENTITIES.NOTIFICATION}`);
    });

    it('debería crear una conexión WebSocket con configuración personalizada', () => {
        const customConfig: ServiceConfig = {
            apiUrl: 'api.example.com',
            apiPort: '8080',
        };
        
        const ws = getNotificationsWS(customConfig);
        
        expect(ws).toBeInstanceOf(MockWebSocket);
        expect(ws.url).toBe(`${PROTOCOLS.WS}://api.example.com:8080/${ENTITIES.NOTIFICATION}`);
    });

    it('debería usar el protocolo WS correcto', () => {
        const config: ServiceConfig = {
            apiUrl: 'test.server.com',
            apiPort: '3000',
        };
        
        const ws = getNotificationsWS(config);
        
        expect(ws.url).toContain('ws://');
        expect(ws.url).not.toContain('wss://');
    });

    it('debería incluir la entidad de notificaciones en la URL', () => {
        const ws = getNotificationsWS();
        
        expect(ws.url).toContain(ENTITIES.NOTIFICATION);
        expect(ws.url).toContain('notifications');
    });

    it('debería manejar diferentes puertos correctamente', () => {
        const configs = [
            { apiUrl: 'localhost', apiPort: '3000' },
            { apiUrl: 'localhost', apiPort: '8080' },
            { apiUrl: 'localhost', apiPort: '9999' },
        ];
        
        configs.forEach(config => {
            const ws = getNotificationsWS(config);
            expect(ws.url).toContain(`:${config.apiPort}/`);
        });
    });
});

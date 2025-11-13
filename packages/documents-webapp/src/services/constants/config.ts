import type { ServiceConfig } from '@workspace/shared-lib/types/Services';

export const defaultConfig: ServiceConfig = {
    apiUrl: import.meta.env.VITE_API_URL || 'localhost',
    apiPort: import.meta.env.VITE_API_PORT || '9090',
};
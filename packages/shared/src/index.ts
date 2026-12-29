/**
 * Shared domain types and constants for Sync Code.
 * Must remain runtime-agnostic (no Node.js or browser-specific APIs).
 */

export const APP_NAME = 'Sync Code' as const;

export interface HealthStatus {
  status: 'ok';
  service: string;
  timestamp: string;
}

export function createErrorResponse(error: unknown, code: string): { error: string; code: string } {
  return {
    error: typeof error === 'string' ? error : String(error),
    code: String(code),
  };
}

export function validateEnv(key: string): string {
  const value = process.env[key];
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export function formatDate(d: Date): string {
  if (!(d instanceof Date) || isNaN(d.getTime())) {
    throw new Error('Invalid date provided');
  }
  return d.toISOString();
}

export function generateId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 11);
  return `${timestamp}-${random}`;
}
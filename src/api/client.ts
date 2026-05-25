import type { ApiErrorCode, ApiResult } from '../types/common';

const DEFAULT_DELAY_MS = 250;

export const apiClient = {
  async delay(ms: number = DEFAULT_DELAY_MS): Promise<void> {
    await new Promise<void>(resolve => setTimeout(resolve, ms));
  },

  success<T>(data: T): ApiResult<T> {
    return { ok: true, data };
  },

  error<T>(code: ApiErrorCode, message: string): ApiResult<T> {
    return { ok: false, code, message };
  },
};

export function unwrap<T>(result: ApiResult<T>): T {
  if (!result.ok) {
    throw new Error(result.message);
  }
  return result.data;
}

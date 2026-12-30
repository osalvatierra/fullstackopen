import axios from 'axios'

export function getErrorMessage(
  error: unknown,
  fallback = 'An unexpected error occurred.',
): string {
  if (
    axios.isAxiosError<{ error?: string }>(error) &&
    error.response?.data?.error
  ) {
    return error.response.data.error
  }
  if (error instanceof Error && error.message) {
    return error.message
  }
  return fallback
}

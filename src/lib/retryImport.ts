/**
 * Retries a dynamic ES module import with exponential backoff to recover from transient ChunkLoadErrors.
 */
export async function retryImport<T>(
  loader: () => Promise<T>,
  retries = 3,
  delayMs = 400
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await loader();
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, delayMs * (attempt + 1)));
      }
    }
  }

  throw lastError;
}

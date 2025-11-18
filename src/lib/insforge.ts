import { createClient } from '@insforge/sdk';

const baseUrl = process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || 'https://tvadjv59.us-east.insforge.app';
const anonKey = process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY || '';

if (!anonKey) {
  console.warn('NEXT_PUBLIC_INSFORGE_ANON_KEY is not set');
}

export const insforge = createClient({
  baseUrl,
  anonKey,
});

// Helper to get authenticated client (when user is logged in)
export const getAuthenticatedClient = (accessToken?: string) => {
  if (!accessToken) {
    return insforge;
  }
  
  // Create a new client instance with the access token
  return createClient({
    baseUrl,
    anonKey,
    // If SDK supports auth headers, add them here
  });
};


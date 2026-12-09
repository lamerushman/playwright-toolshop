import 'dotenv/config'; // reads the .env file (if present) into process.env

/**
 * One place for all environment settings.
 * Tests import `env` instead of reading process.env directly,
 * so a missing value fails early with a clear message.
 */
function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env.`);
  }
  return value;
}

export const env = {
  baseUrl: required('BASE_URL', 'https://practicesoftwaretesting.com'),
  apiUrl: required('API_URL', 'https://api.practicesoftwaretesting.com'),
  customer: {
    email: required('CUSTOMER_EMAIL', 'customer@practicesoftwaretesting.com'),
    password: required('CUSTOMER_PASSWORD', 'welcome01'),
  },
};

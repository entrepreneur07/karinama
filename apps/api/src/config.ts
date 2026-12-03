const env = process.env;

export const config = {
  port: Number(env.PORT ?? 4000),
  corsOrigin: env.CORS_ORIGIN ?? 'http://localhost:3000',
  adminApiKey: env.ADMIN_API_KEY ?? '',
  databaseUrl: env.DATABASE_URL,
};
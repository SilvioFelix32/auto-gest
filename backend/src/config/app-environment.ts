const DEFAULT_PORT = 3000;
const DEFAULT_ACCESS_TTL_SECONDS = 900;
const DEFAULT_REFRESH_TTL_SECONDS = 60 * 60 * 24 * 30;
const MIN_JWT_SECRET_LENGTH = 32;

export class AppEnvironment {
  readonly port: number;
  readonly databaseUrl: string;
  readonly corsOrigins: string[];
  readonly nodeEnv: string;
  readonly jwtAccessSecret: string;
  readonly jwtAccessTtlSeconds: number;
  readonly refreshTtlSeconds: number;
  readonly isProduction: boolean;

  constructor(source: NodeJS.ProcessEnv = process.env) {
    this.port = Number(source.PORT ?? DEFAULT_PORT);
    this.databaseUrl = source.DATABASE_URL?.trim() ?? '';
    this.corsOrigins = (source.CORS_ORIGINS ?? 'http://localhost:3000')
      .split(',')
      .map((origin) => origin.trim())
      .filter((origin) => origin.length > 0);
    this.nodeEnv = source.NODE_ENV?.trim() ?? 'development';
    this.isProduction = this.nodeEnv === 'production';
    this.jwtAccessSecret =
      source.JWT_ACCESS_SECRET?.trim() ?? 'development-only-change-me-32chars!!';
    this.jwtAccessTtlSeconds = Number(
      source.JWT_ACCESS_TTL_SECONDS ?? DEFAULT_ACCESS_TTL_SECONDS,
    );
    this.refreshTtlSeconds = Number(
      source.REFRESH_TTL_SECONDS ?? DEFAULT_REFRESH_TTL_SECONDS,
    );

    if (
      this.isProduction &&
      this.jwtAccessSecret.length < MIN_JWT_SECRET_LENGTH
    ) {
      throw new Error(
        'JWT_ACCESS_SECRET must be at least 32 characters in production',
      );
    }
  }
}
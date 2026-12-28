const DEFAULT_PORT = 3000;

export class AppEnvironment {
  readonly port: number;
  readonly databaseUrl: string;
  readonly corsOrigins: string[];
  readonly nodeEnv: string;

  constructor(source: NodeJS.ProcessEnv = process.env) {
    this.port = Number(source.PORT ?? DEFAULT_PORT);
    this.databaseUrl = source.DATABASE_URL?.trim() ?? '';
    this.corsOrigins = (source.CORS_ORIGINS ?? 'http://localhost:3000')
      .split(',')
      .map((origin) => origin.trim())
      .filter((origin) => origin.length > 0);
    this.nodeEnv = source.NODE_ENV?.trim() ?? 'development';
  }
}
import { type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../../app.module.js';
import {
  CLIENT_ORIGIN_HEADER,
  CLIENT_ORIGIN_WEB,
  REFRESH_COOKIE_NAME,
} from './auth.constants.js';

const shouldRun =
  process.env.RUN_PRISMA_INTEGRATION === '1' && !!process.env.DATABASE_URL;
const describeE2e = shouldRun ? describe : describe.skip;

function extractRefreshCookie(
  setCookieHeader: string[] | undefined,
): string | undefined {
  const raw = setCookieHeader?.find((value) =>
    value.startsWith(`${REFRESH_COOKIE_NAME}=`),
  );
  if (!raw) {
    return undefined;
  }

  return raw.split(';')[0]?.split('=')[1];
}

describeE2e('Auth HTTP (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.use(cookieParser());
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  it('registers a user and omits password fields from the JSON', async () => {
    const email = `user-${randomUUID()}@example.com`;
    const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password: 'password123' })
      .expect(201);

    expect(response.body.accessToken).toEqual(expect.any(String));
    expect(response.body.sessionId).toEqual(expect.any(String));
    expect(response.body.password).toBeUndefined();
    expect(response.body.passwordHash).toBeUndefined();
    expect(extractRefreshCookie(response.headers['set-cookie'])).toBeDefined();
  });

  it('rejects invalid credentials with the same message', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ identifier: 'missing@example.com', password: 'password123' })
      .expect(401);

    expect(response.body.message).toBe('Credenciais inválidas');
  });

  it('refreshes and rotates the cookie, then rejects reuse', async () => {
    const email = `refresh-${randomUUID()}@example.com`;
    const register = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password: 'password123' })
      .expect(201);

    const firstCookie = extractRefreshCookie(register.headers['set-cookie']);
    expect(firstCookie).toBeDefined();

    const refreshed = await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Cookie', `${REFRESH_COOKIE_NAME}=${firstCookie}`)
      .set(CLIENT_ORIGIN_HEADER, CLIENT_ORIGIN_WEB)
      .expect(200);

    expect(refreshed.body.sessionId).toBe(register.body.sessionId);

    await request(app.getHttpServer())
      .post('/auth/refresh')
      .set('Cookie', `${REFRESH_COOKIE_NAME}=${firstCookie}`)
      .set(CLIENT_ORIGIN_HEADER, CLIENT_ORIGIN_WEB)
      .expect(401);
  });

  it('requires the client header and refresh cookie on logout', async () => {
    const email = `logout-${randomUUID()}@example.com`;
    const register = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password: 'password123' })
      .expect(201);

    const cookie = extractRefreshCookie(register.headers['set-cookie']);
    await request(app.getHttpServer())
      .post('/auth/logout')
      .set('Cookie', `${REFRESH_COOKIE_NAME}=${cookie}`)
      .expect(401);

    await request(app.getHttpServer())
      .post('/auth/logout')
      .set(CLIENT_ORIGIN_HEADER, CLIENT_ORIGIN_WEB)
      .expect(401);

    await request(app.getHttpServer())
      .post('/auth/logout')
      .set('Cookie', `${REFRESH_COOKIE_NAME}=${cookie}`)
      .set(CLIENT_ORIGIN_HEADER, CLIENT_ORIGIN_WEB)
      .expect(204);
  });

  it('returns the current user from GET /auth/me', async () => {
    const email = `me-${randomUUID()}@example.com`;
    const register = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password: 'password123' })
      .expect(201);

    const me = await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${register.body.accessToken}`)
      .expect(200);

    expect(me.body.email).toBe(email);
    expect(me.body.passwordHash).toBeUndefined();
  });
});
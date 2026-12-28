export type AccessTokenPayload = {
  sub: string;
};

export abstract class AccessTokenPort {
  abstract sign(userId: string): Promise<string>;
  abstract verify(token: string): Promise<AccessTokenPayload>;
}
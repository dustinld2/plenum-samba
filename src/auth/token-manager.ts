import type { SambaSafetyRequestDescriptor, SambaSafetyTokenResponse } from "../types";

export interface SambaSafetyTokenState {
  accessToken: string;
  expiresAt: Date;
  scope?: string;
}

export class SambaSafetyTokenManager {
  private state: SambaSafetyTokenState | null = null;

  static buildObtainTokenRequest(): SambaSafetyRequestDescriptor<URLSearchParams> {
    const body = new URLSearchParams();
    body.set("grant_type", "client_credentials");
    body.set("scope", "API");
    return {
      method: "POST",
      path: "/oauth2/v1/token",
      body,
      auth: "basic",
      contentType: "application/x-www-form-urlencoded"
    };
  }

  static buildRevokeTokenRequest(token: string): SambaSafetyRequestDescriptor<URLSearchParams> {
    const body = new URLSearchParams();
    body.set("token", token);
    return {
      method: "POST",
      path: "/oauth2/v1/revoke",
      body,
      auth: "none",
      contentType: "application/x-www-form-urlencoded"
    };
  }

  remember(response: SambaSafetyTokenResponse, now = new Date()): SambaSafetyTokenState {
    const safetyWindowMs = 60_000;
    this.state = {
      accessToken: response.access_token,
      expiresAt: new Date(now.getTime() + response.expires_in * 1000 - safetyWindowMs),
      scope: response.scope
    };
    return this.state;
  }

  current(now = new Date()): SambaSafetyTokenState | null {
    if (!this.state || this.state.expiresAt <= now) {
      return null;
    }
    return this.state;
  }

  clear(): void {
    this.state = null;
  }
}


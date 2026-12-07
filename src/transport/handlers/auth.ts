import type { Request, Response } from "express";
import type { AuthService, AuthTokens } from "../../services/auth/auth.types.js";
import type { AuthCredentialRequest } from "../dto/auth/requests.js";
import { InvalidDataError, UnauthorizedError } from "../../shared/error.js";

export interface AuthHandlers {
  register(
    req: Request<{}, {}, AuthCredentialRequest>,
    res: Response,
  ): Promise<void>;
  login(
    req: Request<{}, {}, AuthCredentialRequest>,
    res: Response,
  ): Promise<void>;
  refresh(req: Request, res: Response): Promise<void>;
  me(req: Request, res: Response): Promise<void>;
  logout(req: Request, res: Response): Promise<void>;
}

const secure = process.env.NODE_ENV === "production";

function setAuthCookies(res: Response, tokens: AuthTokens): void {
  res.cookie("accessToken", tokens.accessToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
    path: "/",
  });

  res.cookie("refreshToken", tokens.refreshToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/auth",
  });
}

export function createAuthHandlers(service: AuthService): AuthHandlers {
  return {
    async register(req, res) {
      const { email, password } = req.body || {};
      if (!email || typeof email !== "string" || !password || typeof password !== "string") {
        throw new InvalidDataError("User");
      }
      const user = await service.register({ email, password });
      res.status(201).json(user);
    },

    async login(req, res) {
      const { email, password } = req.body || {};
      if (!email || typeof email !== "string" || !password || typeof password !== "string") {
        throw new UnauthorizedError("Invalid email or password");
      }
      const result = await service.login({ email, password });
      setAuthCookies(res, result);
      res.status(200).json({ user: result.user });
    },

    async refresh(req, res) {
      const token = req.cookies?.refreshToken;
      if (typeof token !== "string") {
        throw new UnauthorizedError("Unauthorized");
      }
      const tokens = await service.refresh(token);
      setAuthCookies(res, tokens);
      res.status(200).json({ message: "Tokens updated" });
    },

    async me(req, res) {
      const userId: number = res.locals.userId;
      const user = await service.me(userId);
      res.status(200).json(user);
    },

    async logout(req, res) {
      const token = req.cookies?.refreshToken;
      await service.logout(typeof token === "string" ? token : undefined);

      res.clearCookie("accessToken", {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/",
      });

      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/auth",
      });

      res.status(200).json({ message: "Logout successfully" });
    },
  };
}

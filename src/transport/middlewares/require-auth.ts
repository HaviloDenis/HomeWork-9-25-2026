import type { RequestHandler } from "express";
import { UnauthorizedError } from "../../shared/error.js";

export function createRequireAuth(
    verifyAccessToken: (token: string) => number
): RequestHandler {
    return (req, res, next) => {
        const token = req.cookies?.accessToken;
        if (typeof token !== "string") {
            throw new UnauthorizedError("Unauthorized");
        }
        res.locals.userId = verifyAccessToken(token);
        next();
    };
}

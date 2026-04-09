import crypto from "node:crypto";

export const ADMIN_COOKIE_NAME = "sso-admin-session";

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin12345";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "sai-siddhi-opticians-session";
const DEFAULT_ADMIN_PASSWORD = "admin12345";

function safeCompare(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

export function getAdminUsername() {
  return ADMIN_USERNAME;
}

export function isUsingDefaultAdminCredentials() {
  return ADMIN_USERNAME === "admin" && ADMIN_PASSWORD === DEFAULT_ADMIN_PASSWORD;
}

export function isValidAdminCredentials(username, password) {
  return safeCompare(username, ADMIN_USERNAME) && safeCompare(password, ADMIN_PASSWORD);
}

export function createAdminSessionValue() {
  return crypto
    .createHash("sha256")
    .update(`${ADMIN_USERNAME}:${ADMIN_PASSWORD}:${SESSION_SECRET}`)
    .digest("hex");
}

export function isValidAdminSession(sessionValue) {
  return sessionValue === createAdminSessionValue();
}

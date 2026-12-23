import { describe, expect, it } from "vitest";
import { isProtectedAdminRequest } from "../store/slices";

describe("admin 401 redirects", () => {
  it("does not treat public homepage reads as protected admin requests", () => {
    expect(isProtectedAdminRequest("properties", "get")).toBe(false);
    expect(isProtectedAdminRequest("real-state-site-content", "get")).toBe(false);
  });

  it("keeps admin data reads and mutations protected", () => {
    expect(isProtectedAdminRequest("users", "get")).toBe(true);
    expect(isProtectedAdminRequest("properties", "post")).toBe(true);
  });

  it("does not redirect for user authentication requests", () => {
    expect(isProtectedAdminRequest("users/login", "post")).toBe(false);
    expect(isProtectedAdminRequest("user-auth/register", "post")).toBe(false);
  });
});

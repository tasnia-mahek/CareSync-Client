import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getPasswordError,
  getRegistrationError,
  getSafeRedirect,
  includesRoleUpdate,
} from "./auth-policy.mjs";

test("registration requires a mixed-case password of at least six characters", () => {
  const fields = { name: "Care User", role: "patient" };
  assert.notEqual(getRegistrationError({ ...fields, password: "short" }), null);
  assert.notEqual(
    getRegistrationError({ ...fields, password: "lowercase1" }),
    null,
  );
  assert.notEqual(
    getRegistrationError({ ...fields, password: "UPPERCASE1" }),
    null,
  );
  assert.equal(getRegistrationError({ ...fields, password: "Secure1" }), null);
});

test("password changes and resets can reuse the same password policy", () => {
  assert.notEqual(getPasswordError("weakpass"), null);
  assert.notEqual(getPasswordError("Weak"), null);
  assert.equal(getPasswordError("Secure1"), null);
});

test("registration allows only patient or operator roles", () => {
  const fields = { name: "Care User", password: "Secure1" };
  assert.equal(getRegistrationError(fields), null);
  assert.equal(getRegistrationError({ ...fields, role: "operator" }), null);
  assert.notEqual(getRegistrationError({ ...fields, role: "admin" }), null);
});

test("registration requires a name and validates optional image URLs", () => {
  assert.notEqual(getRegistrationError({ name: "", password: "Secure1" }), null);
  assert.notEqual(
    getRegistrationError({
      name: "Care User",
      password: "Secure1",
      image: "javascript:alert(1)",
    }),
    null,
  );
});

test("profile updates cannot contain a role change", () => {
  assert.equal(includesRoleUpdate({ name: "Care User", image: "https://example.test/a.png" }), false);
  assert.equal(includesRoleUpdate({ role: "admin" }), true);
  assert.equal(includesRoleUpdate({ data: { role: "admin" } }), true);
});

test("post-auth redirects must stay on the CareSync origin", () => {
  assert.equal(getSafeRedirect("/book/doctor-id"), "/book/doctor-id");
  assert.equal(getSafeRedirect("//example.com"), null);
  assert.equal(getSafeRedirect("https://example.com"), null);
  assert.equal(getSafeRedirect("/\\example.com"), null);
});

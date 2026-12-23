import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getPasswordError,
  getRegistrationError,
  includesRoleUpdate,
} from "./auth-policy.mjs";

test("registration requires a mixed-case password of at least six characters", () => {
  assert.notEqual(getRegistrationError({ password: "short", role: "patient" }), null);
  assert.notEqual(getRegistrationError({ password: "lowercase1", role: "patient" }), null);
  assert.notEqual(getRegistrationError({ password: "UPPERCASE1", role: "patient" }), null);
  assert.equal(getRegistrationError({ password: "Secure1", role: "patient" }), null);
});

test("password changes and resets can reuse the same password policy", () => {
  assert.notEqual(getPasswordError("weakpass"), null);
  assert.notEqual(getPasswordError("Weak"), null);
  assert.equal(getPasswordError("Secure1"), null);
});

test("registration allows only patient or operator roles", () => {
  assert.equal(getRegistrationError({ password: "Secure1" }), null);
  assert.equal(getRegistrationError({ password: "Secure1", role: "operator" }), null);
  assert.notEqual(getRegistrationError({ password: "Secure1", role: "admin" }), null);
});

test("profile updates cannot contain a role change", () => {
  assert.equal(includesRoleUpdate({ name: "Care User", image: "https://example.test/a.png" }), false);
  assert.equal(includesRoleUpdate({ role: "admin" }), true);
  assert.equal(includesRoleUpdate({ data: { role: "admin" } }), true);
});

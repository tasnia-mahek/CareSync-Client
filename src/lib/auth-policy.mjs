export function getPasswordError(password) {
  if (
    typeof password !== "string" ||
    password.length < 6 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password)
  ) {
    return "Password must be at least 6 characters and include an uppercase and a lowercase letter.";
  }

  return null;
}

export function getRegistrationError({ password, role }) {
  const passwordError = getPasswordError(password);
  if (passwordError) {
    return passwordError;
  }

  if (role !== undefined && role !== "patient" && role !== "operator") {
    return "Registration role must be patient or operator.";
  }

  return null;
}

export function includesRoleUpdate(body) {
  return (
    Object.hasOwn(body, "role") ||
    (typeof body.data === "object" &&
      body.data !== null &&
      Object.hasOwn(body.data, "role"))
  );
}

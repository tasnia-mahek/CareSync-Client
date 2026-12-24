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

function isWebUrl(value) {
  try {
    const url = new URL(value);
    return (url.protocol === "http:" || url.protocol === "https:") && !!url.hostname;
  } catch {
    return false;
  }
}

export function getRegistrationError({ password, role, name, image }) {
  const passwordError = getPasswordError(password);
  if (passwordError) {
    return passwordError;
  }

  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    return "Name must be between 1 and 100 characters.";
  }

  if (role !== undefined && role !== "patient" && role !== "operator") {
    return "Registration role must be patient or operator.";
  }

  if (image !== undefined && image !== null && image !== "") {
    if (typeof image !== "string" || image.length > 2048 || !isWebUrl(image)) {
      return "Profile image must be a valid HTTP or HTTPS URL.";
    }
  }

  return null;
}

export function getProfileUpdateError(body) {
  if (body.name !== undefined) {
    if (
      typeof body.name !== "string" ||
      !body.name.trim() ||
      body.name.trim().length > 100
    ) {
      return "Name must be between 1 and 100 characters.";
    }
  }

  if (body.bio !== undefined && (typeof body.bio !== "string" || body.bio.length > 2000)) {
    return "Bio must be 2,000 characters or fewer.";
  }

  if (
    body.address !== undefined &&
    (typeof body.address !== "string" || body.address.length > 50)
  ) {
    return "Address must be 50 characters or fewer.";
  }

  if (
    body.city !== undefined &&
    (typeof body.city !== "string" || body.city.length > 50)
  ) {
    return "City must be 50 characters or fewer.";
  }

  if (
    body.postcode !== undefined &&
    (typeof body.postcode !== "string" ||
      (body.postcode && !/^[A-Za-z0-9 -]{2,30}$/.test(body.postcode.trim())))
  ) {
    return "Postal code must be 2 to 30 letters or numbers.";
  }

  if (
    body.phone !== undefined &&
    (typeof body.phone !== "string" ||
      !/^[+()\d\s.-]{7,25}$/.test(body.phone.trim()))
  ) {
    return "Phone must be a valid contact number.";
  }

  if (body.image !== undefined && body.image !== null && body.image !== "") {
    if (
      typeof body.image !== "string" ||
      body.image.length > 2048 ||
      !isWebUrl(body.image)
    ) {
      return "Profile image must be a valid HTTP or HTTPS URL.";
    }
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

export function getSafeRedirect(value) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\")
  ) {
    return null;
  }

  return value;
}

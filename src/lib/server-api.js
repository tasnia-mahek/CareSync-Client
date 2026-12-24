const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

async function getAccessToken() {
  if (!apiBaseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL must be configured.");
  }

  const tokenResponse = await fetch("/api/auth/token", { cache: "no-store" });
  let result;
  try {
    result = await tokenResponse.json();
  } catch {
    throw new Error("CareSync could not retrieve your access token.");
  }

  if (!tokenResponse.ok || typeof result?.token !== "string") {
    throw new Error(
      result?.message || "CareSync could not retrieve your access token.",
    );
  }

  return result.token;
}

export async function requestServerApi(path, options = {}) {
  const token = await getAccessToken();
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("CareSync received an invalid response from the server.");
  }

  if (!response.ok) {
    throw new Error(result?.error || "The request could not be completed.");
  }

  return result;
}

export async function requestPublicApi(path, options = {}) {
  if (!apiBaseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL must be configured.");
  }

  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("CareSync received an invalid response from the server.");
  }
  if (!response.ok) {
    throw new Error(result?.error || "The request could not be completed.");
  }
  return result;
}

export async function downloadServerApi(path, filename) {
  const token = await getAccessToken();

  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) {
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("The file could not be downloaded.");
    }
    throw new Error(result?.error || "The file could not be downloaded.");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function uploadServerImage(file) {
  const token = await getAccessToken();
  const response = await fetch(`${apiBaseUrl}/profile/avatar`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": file.type,
    },
    body: file,
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("CareSync received an invalid avatar upload response.");
  }
  if (!response.ok || typeof result?.imageUrl !== "string") {
    throw new Error(result?.error || "Unable to upload your avatar.");
  }

  return result.imageUrl;
}

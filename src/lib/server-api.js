const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

export async function requestServerApi(path, options = {}) {
  if (!apiBaseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL must be configured.");
  }

  const tokenResponse = await fetch("/api/auth/token", { cache: "no-store" });
  let tokenResult;
  try {
    tokenResult = await tokenResponse.json();
  } catch {
    throw new Error("CareSync could not retrieve your access token.");
  }

  if (!tokenResponse.ok || typeof tokenResult?.token !== "string") {
    throw new Error(
      tokenResult?.message || "CareSync could not retrieve your access token.",
    );
  }

  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${tokenResult.token}`);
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
  if (!apiBaseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL must be configured.");
  }

  const tokenResponse = await fetch("/api/auth/token", { cache: "no-store" });
  let tokenResult;
  try {
    tokenResult = await tokenResponse.json();
  } catch {
    throw new Error("CareSync could not retrieve your access token.");
  }
  if (!tokenResponse.ok || typeof tokenResult?.token !== "string") {
    throw new Error(
      tokenResult?.message || "CareSync could not retrieve your access token.",
    );
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { Authorization: `Bearer ${tokenResult.token}` },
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
  URL.revokeObjectURL(url);
}

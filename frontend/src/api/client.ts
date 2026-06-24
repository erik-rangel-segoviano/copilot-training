import type { ApiError, HealthResponse, LoginPayload, TokenResponse } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function parseJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T;
  return data;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/health`);
  if (!response.ok) {
    throw new Error("Unable to connect to backend");
  }
  return parseJson<HealthResponse>(response);
}

export async function loginRequest(payload: LoginPayload): Promise<TokenResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "Login failed";
    try {
      const errorData = await parseJson<ApiError>(response);
      if (errorData.detail) {
        message = errorData.detail;
      }
    } catch {
      // Keep default message when response body is not JSON.
    }
    throw new Error(message);
  }

  return parseJson<TokenResponse>(response);
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8082";

export async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const isLoginRequest = endpoint === "/api/auth/login";
    const token = typeof window !== "undefined" && !isLoginRequest
        ? localStorage.getItem("accessToken")
        : null;
    const headers = new Headers(options.headers);

    if (options.body && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }
    if (token && !headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const errorData: unknown = await response.json().catch(() => null);
        if (response.status === 401 && typeof window !== "undefined" && !isLoginRequest) {
            localStorage.removeItem("accessToken");
            if (window.location.pathname !== "/login") {
                window.location.assign("/login");
            }
        }
        const message =
            typeof errorData === "object" && errorData !== null && "message" in errorData &&
            typeof errorData.message === "string"
                ? errorData.message
                : `API 요청 오류: ${response.status}`;
        throw new Error(message);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}

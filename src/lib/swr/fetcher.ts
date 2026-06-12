export async function fetchJson<T = any>(url: string, init?: RequestInit): Promise<T> {
    const response = await fetch(url, init);
    const contentType = response.headers.get("content-type") || "";
    const body = await response.text();

    let data: unknown = null;
    if (body && contentType.includes("application/json")) {
        data = JSON.parse(body);
    }

    if (!response.ok) {
        const errorData = data && typeof data === "object" ? data as Record<string, unknown> : null;
        const message =
            typeof errorData?.message === "string"
                ? errorData.message
                : typeof errorData?.error === "string"
                    ? errorData.error
                    : `Request failed with status ${response.status}`;
        throw new Error(message);
    }

    if (body && !contentType.includes("application/json")) {
        throw new Error(`Expected JSON from ${url}, received ${contentType || "unknown content type"}`);
    }

    return data as T;
}

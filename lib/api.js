const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/backend";

export async function apiGet(path) {
    const res = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
    if (!res.ok) {
        throw new Error(`API request failed: ${res.status} ${path}`);
    }
    return res.json();
}

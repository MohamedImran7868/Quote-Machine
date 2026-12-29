const API_URL = "https://quoteslate.vercel.app/api";

// The most quotes QuoteSlate returns in one request.
export const MAX_BATCH_SIZE = 50;

export class RateLimitError extends Error {}

async function request(path, signal) {
    const response = await fetch(`${API_URL}${path}`, { signal });

    if (response.status === 429) {
        throw new RateLimitError("QuoteSlate's request limit was reached");
    }
    return response;
}

function assertOk(response) {
    if (!response.ok) {
        throw new Error(`QuoteSlate responded with status ${response.status}`);
    }
}

export async function fetchQuotes({ category, signal }) {
    const params = new URLSearchParams({ count: MAX_BATCH_SIZE });
    if (category) {
        params.set("tags", category);
    }

    const response = await request(`/quotes/random?${params}`, signal);

    // QuoteSlate answers 404 when no quote matches the filters.
    if (response.status === 404) {
        return [];
    }
    assertOk(response);

    // A single match comes back as an object instead of an array.
    const data = await response.json();
    return Array.isArray(data) ? data : [data];
}

export async function fetchCategories(signal) {
    const response = await request("/tags", signal);
    assertOk(response);
    return response.json();
}

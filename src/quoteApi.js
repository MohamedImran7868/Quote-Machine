const API_URL = "https://quoteslate.vercel.app/api";

export async function fetchRandomQuote() {
    const response = await fetch(`${API_URL}/quotes/random`);

    if (!response.ok) {
        throw new Error(`QuoteSlate responded with status ${response.status}`);
    }

    const { quote, author } = await response.json();
    return { quote, author };
}

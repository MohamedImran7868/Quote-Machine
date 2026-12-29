import { useState } from "react";
import { MAX_AUTHOR_LENGTH, MAX_QUOTE_LENGTH } from "./collectionStore.js";

function OwnQuoteForm({ isSaving, onSubmit }) {
    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        const wasSaved = await onSubmit({
            quote: quote.trim(),
            author: author.trim() || "Unknown"
        });
        if (wasSaved) {
            setQuote("");
            setAuthor("");
        }
    }

    return (
        <form className="form own-quote-form" onSubmit={handleSubmit}>
            <h3>Add your own quote</h3>
            <label>
                Quote
                <textarea
                    rows="3"
                    maxLength={MAX_QUOTE_LENGTH}
                    value={quote}
                    onChange={event => setQuote(event.target.value)}
                />
            </label>
            <label>
                Author (optional)
                <input
                    maxLength={MAX_AUTHOR_LENGTH}
                    value={author}
                    onChange={event => setAuthor(event.target.value)}
                />
            </label>
            <button className="btn" disabled={isSaving || !quote.trim()}>Add quote</button>
        </form>
    );
}

export default OwnQuoteForm;

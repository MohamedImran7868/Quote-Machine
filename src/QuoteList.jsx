import QuoteCard from "./QuoteCard.jsx";
import { RateLimitError } from "./quoteApi.js";
import { useQuotes } from "./useQuotes.js";

function getErrorMessage(error) {
    return error instanceof RateLimitError
        ? "Too many requests. Please wait a few minutes and try again."
        : "Couldn't load quotes. Check your connection and try again.";
}

function QuoteList({ category, onSave }) {
    const { quotes, isLoading, error, hasMore, loadMore, retry } = useQuotes(category);
    const isEmpty = quotes.length === 0;

    return (
        <section aria-label="Quotes" aria-busy={isLoading}>
            <ul className="quote-list">
                {quotes.map(quote => (
                    <QuoteCard key={quote.id} quote={quote.quote} author={quote.author}>
                        <button
                            className="link-btn"
                            aria-label={`Save this quote by ${quote.author}`}
                            onClick={() => onSave(quote)}
                        >
                            Save
                        </button>
                    </QuoteCard>
                ))}
            </ul>

            <div className="list-status">
                {error && (
                    <>
                        <p role="alert">{getErrorMessage(error)}</p>
                        <button className="btn" onClick={retry}>Try again</button>
                    </>
                )}
                {isLoading && isEmpty && <p role="status">Loading quotes…</p>}
                {!error && !isLoading && isEmpty && <p>No quotes found in this category.</p>}
                {!error && !isEmpty && hasMore && (
                    <button className="btn" onClick={loadMore} disabled={isLoading}>
                        {isLoading ? "Loading…" : "Load more"}
                    </button>
                )}
                {!error && !isEmpty && !hasMore && <p>No more new quotes found.</p>}
            </div>
        </section>
    );
}

export default QuoteList;

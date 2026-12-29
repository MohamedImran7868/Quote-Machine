import { FaTwitter } from "react-icons/fa";

// Children are extra buttons shown beside the tweet link.
function QuoteCard({ quote, author, children }) {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `"${quote}" - ${author}`
    )}`;

    return (
        <li className="quote-card">
            <blockquote className="text">{quote}</blockquote>
            <div className="quote-footer">
                <span className="author">- {author}</span>
                <div className="quote-actions">
                    {children}
                    <a
                        className="tweet-quote"
                        href={tweetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Tweet this quote by ${author}`}
                    >
                        <FaTwitter aria-hidden="true" />
                    </a>
                </div>
            </div>
        </li>
    );
}

export default QuoteCard;

import { useState } from "react";
import QuoteCard from "../QuoteCard.jsx";
import { addOwnQuote, deleteCollection, removeQuote, renameCollection } from "./collectionStore.js";
import NameForm from "./NameForm.jsx";
import OwnQuoteForm from "./OwnQuoteForm.jsx";
import { useSavedQuotes } from "./useLiveList.js";
import { useSave } from "./useSave.js";

function CollectionView({ userId, collection }) {
    const quotes = useSavedQuotes(userId, collection.id);
    const { isSaving, hasFailed, save } = useSave();
    const [mode, setMode] = useState("view");

    async function rename(name) {
        const wasSaved = await save(() => renameCollection(userId, collection.id, name));
        if (wasSaved) {
            setMode("view");
        }
        return wasSaved;
    }

    return (
        <section className="collection" aria-label={collection.name}>
            {mode === "view" && (
                <div className="collection-header">
                    <h2>{collection.name}</h2>
                    <button className="link-btn" onClick={() => setMode("rename")}>Rename</button>
                    <button className="link-btn" onClick={() => setMode("delete")}>Delete</button>
                </div>
            )}
            {mode === "rename" && (
                <NameForm
                    label="Collection name"
                    initialName={collection.name}
                    submitLabel="Save name"
                    isSaving={isSaving}
                    onSubmit={rename}
                    onCancel={() => setMode("view")}
                />
            )}
            {mode === "delete" && (
                <div className="collection-header" role="alert">
                    <p>Delete &ldquo;{collection.name}&rdquo; and every quote in it? This can&apos;t be undone.</p>
                    <button
                        className="btn btn-danger"
                        disabled={isSaving}
                        onClick={() => save(() => deleteCollection(userId, collection.id))}
                    >
                        Delete collection
                    </button>
                    <button className="link-btn" onClick={() => setMode("view")}>Cancel</button>
                </div>
            )}
            {hasFailed && (
                <p role="alert" className="error">Couldn&apos;t save that change. Please try again.</p>
            )}

            {quotes.isLoading && <p role="status">Loading quotes…</p>}
            {quotes.hasFailed && (
                <p role="alert" className="error">Couldn&apos;t load this collection. Reload the page to try again.</p>
            )}
            {!quotes.isLoading && !quotes.hasFailed && quotes.items.length === 0 && (
                <p>Nothing here yet. Save a quote from Browse, or add your own below.</p>
            )}
            <ul className="quote-list">
                {quotes.items.map(({ id, quote, author }) => (
                    <QuoteCard key={id} quote={quote} author={author}>
                        <button
                            className="link-btn"
                            aria-label={`Remove this quote by ${author}`}
                            disabled={isSaving}
                            onClick={() => save(() => removeQuote(userId, collection.id, id))}
                        >
                            Remove
                        </button>
                    </QuoteCard>
                ))}
            </ul>

            <OwnQuoteForm
                isSaving={isSaving}
                onSubmit={ownQuote => save(() => addOwnQuote(userId, collection.id, ownQuote))}
            />
        </section>
    );
}

export default CollectionView;

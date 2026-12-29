import { useState } from "react";
import Dialog from "../Dialog.jsx";
import { createCollection, saveQuote } from "./collectionStore.js";
import NameForm from "./NameForm.jsx";
import { useCollections } from "./useLiveList.js";
import { useSave } from "./useSave.js";

function SaveDialog({ userId, quote, onClose }) {
    const collections = useCollections(userId);
    const { isSaving, hasFailed, save } = useSave();
    const [savedIds, setSavedIds] = useState([]);

    function saveTo(collectionId) {
        return save(async () => {
            await saveQuote(userId, collectionId, quote);
            setSavedIds(ids => [...ids, collectionId]);
        });
    }

    function saveToNew(name) {
        return save(async () => {
            const collectionId = await createCollection(userId, name);
            await saveQuote(userId, collectionId, quote);
            setSavedIds(ids => [...ids, collectionId]);
        });
    }

    return (
        <Dialog title="Save to a collection" onClose={onClose}>
            {collections.isLoading && <p role="status">Loading your collections…</p>}
            {collections.hasFailed && (
                <p role="alert" className="error">Couldn&apos;t load your collections.</p>
            )}
            <ul className="save-list">
                {collections.items.map(({ id, name }) => {
                    const isSaved = savedIds.includes(id);
                    return (
                        <li key={id}>
                            <span>{name}</span>
                            <button
                                type="button"
                                className="btn"
                                aria-label={`${isSaved ? "Saved" : "Save"} to ${name}`}
                                onClick={() => saveTo(id)}
                                disabled={isSaving || isSaved}
                            >
                                {isSaved ? "Saved" : "Save"}
                            </button>
                        </li>
                    );
                })}
            </ul>
            <NameForm
                label="New collection"
                submitLabel="Create and save"
                isSaving={isSaving}
                onSubmit={saveToNew}
            />
            {hasFailed && (
                <p role="alert" className="error">Couldn&apos;t save the quote. Please try again.</p>
            )}
        </Dialog>
    );
}

export default SaveDialog;

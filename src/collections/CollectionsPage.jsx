import { useState } from "react";
import { createCollection } from "./collectionStore.js";
import CollectionView from "./CollectionView.jsx";
import NameForm from "./NameForm.jsx";
import { useCollections } from "./useLiveList.js";
import { useSave } from "./useSave.js";

function CollectionsPage({ userId }) {
    const { items: collections, isLoading, hasFailed: couldNotLoad } = useCollections(userId);
    const { isSaving, hasFailed: couldNotCreate, save } = useSave();
    const [selectedId, setSelectedId] = useState(null);

    // Fall back to the first collection when nothing is picked or the picked one was deleted.
    const selected = collections.find(({ id }) => id === selectedId) ?? collections[0];

    function create(name) {
        return save(async () => setSelectedId(await createCollection(userId, name)));
    }

    if (isLoading) {
        return <p role="status">Loading your collections…</p>;
    }
    if (couldNotLoad) {
        return (
            <p role="alert" className="error">
                Couldn&apos;t load your collections. Reload the page to try again.
            </p>
        );
    }

    return (
        <>
            <div className="collections-bar">
                <nav className="tabs" aria-label="Your collections">
                    {collections.map(({ id, name }) => (
                        <button
                            key={id}
                            className="tab"
                            aria-current={id === selected.id ? "true" : undefined}
                            onClick={() => setSelectedId(id)}
                        >
                            {name}
                        </button>
                    ))}
                </nav>
                <NameForm
                    label="New collection"
                    submitLabel="Create"
                    isSaving={isSaving}
                    onSubmit={create}
                />
            </div>
            {couldNotCreate && (
                <p role="alert" className="error">Couldn&apos;t create the collection. Please try again.</p>
            )}
            {selected
                ? <CollectionView key={selected.id} userId={userId} collection={selected} />
                : <p>You don&apos;t have any collections yet. Name your first one above.</p>}
        </>
    );
}

export default CollectionsPage;

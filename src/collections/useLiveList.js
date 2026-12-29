import { useCallback, useEffect, useState } from "react";
import { watchCollections, watchSavedQuotes } from "./collectionStore.js";

const initialState = { items: [], isLoading: true, hasFailed: false };

function useLiveList(subscribe) {
    const [state, setState] = useState(initialState);

    useEffect(() => {
        setState(initialState);
        return subscribe(
            items => setState({ items, isLoading: false, hasFailed: false }),
            error => {
                console.error("Error loading from Firestore:", error);
                setState({ items: [], isLoading: false, hasFailed: true });
            }
        );
    }, [subscribe]);

    return state;
}

export function useCollections(userId) {
    return useLiveList(useCallback(
        (onChange, onError) => watchCollections(userId, onChange, onError),
        [userId]
    ));
}

export function useSavedQuotes(userId, collectionId) {
    return useLiveList(useCallback(
        (onChange, onError) => watchSavedQuotes(userId, collectionId, onChange, onError),
        [userId, collectionId]
    ));
}

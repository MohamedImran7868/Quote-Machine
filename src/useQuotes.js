import { useEffect, useReducer, useState } from "react";
import { fetchQuotes, MAX_BATCH_SIZE } from "./quoteApi.js";

const PAGE_SIZE = 9;

const initialState = {
    quotes: [],
    visibleCount: PAGE_SIZE,
    isLoading: true,
    error: null,
    isExhausted: false
};

function reducer(state, action) {
    switch (action.type) {
        case "requested":
            return { ...state, isLoading: true, error: null };
        case "received": {
            // Batches are random, so later ones can repeat quotes we already have.
            const quotesById = new Map(state.quotes.map(quote => [quote.id, quote]));
            for (const quote of action.batch) {
                if (!quotesById.has(quote.id)) {
                    quotesById.set(quote.id, quote);
                }
            }
            const foundNothingNew = quotesById.size === state.quotes.length;
            return {
                ...state,
                quotes: [...quotesById.values()],
                isLoading: false,
                isExhausted: foundNothingNew || action.batch.length < MAX_BATCH_SIZE
            };
        }
        case "failed":
            return { ...state, isLoading: false, error: action.error };
        case "showedMore":
            return { ...state, visibleCount: state.visibleCount + PAGE_SIZE };
        default:
            return state;
    }
}

export function useQuotes(category) {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [requestNumber, setRequestNumber] = useState(0);
    const { quotes, visibleCount, isLoading, error, isExhausted } = state;

    useEffect(() => {
        const controller = new AbortController();

        dispatch({ type: "requested" });
        fetchQuotes({ category, signal: controller.signal })
            .then(batch => {
                if (!controller.signal.aborted) {
                    dispatch({ type: "received", batch });
                }
            })
            .catch(error => {
                if (!controller.signal.aborted) {
                    console.error("Error fetching quotes:", error);
                    dispatch({ type: "failed", error });
                }
            });

        return () => controller.abort();
    }, [category, requestNumber]);

    function requestBatch() {
        setRequestNumber(number => number + 1);
    }

    function loadMore() {
        dispatch({ type: "showedMore" });
        if (visibleCount + PAGE_SIZE > quotes.length && !isExhausted) {
            requestBatch();
        }
    }

    return {
        quotes: quotes.slice(0, visibleCount),
        isLoading,
        error,
        hasMore: visibleCount < quotes.length || !isExhausted,
        loadMore,
        retry: requestBatch
    };
}

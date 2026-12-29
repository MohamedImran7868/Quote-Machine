import { useState } from "react";

// Runs one write at a time and tracks whether it's in progress or failed.
export function useSave() {
    const [isSaving, setIsSaving] = useState(false);
    const [hasFailed, setHasFailed] = useState(false);

    // Resolves to true if the write succeeded.
    async function save(write) {
        setIsSaving(true);
        setHasFailed(false);
        try {
            await write();
            return true;
        } catch (error) {
            console.error("Error saving to Firestore:", error);
            setHasFailed(true);
            return false;
        } finally {
            setIsSaving(false);
        }
    }

    return { isSaving, hasFailed, save };
}

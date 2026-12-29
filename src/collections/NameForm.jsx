import { useState } from "react";
import { MAX_NAME_LENGTH } from "./collectionStore.js";

function NameForm({ label, initialName = "", submitLabel, isSaving, onSubmit, onCancel }) {
    const [name, setName] = useState(initialName);
    const trimmedName = name.trim();

    async function handleSubmit(event) {
        event.preventDefault();
        if (await onSubmit(trimmedName)) {
            setName("");
        }
    }

    return (
        <form className="name-form" onSubmit={handleSubmit}>
            <label>
                {label}
                <input
                    maxLength={MAX_NAME_LENGTH}
                    value={name}
                    onChange={event => setName(event.target.value)}
                />
            </label>
            <button className="btn" disabled={isSaving || !trimmedName}>{submitLabel}</button>
            {onCancel && (
                <button type="button" className="link-btn" onClick={onCancel}>Cancel</button>
            )}
        </form>
    );
}

export default NameForm;

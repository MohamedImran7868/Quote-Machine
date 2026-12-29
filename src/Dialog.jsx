import { useEffect, useRef } from "react";

function Dialog({ title, onClose, children }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    function handleCancel(event) {
        // React removes the dialog, so stop the browser from closing it first.
        event.preventDefault();
        onClose();
    }

    return (
        <dialog ref={dialogRef} className="dialog" aria-label={title} onCancel={handleCancel}>
            <div className="dialog-header">
                <h2>{title}</h2>
                <button type="button" className="link-btn" onClick={onClose}>Close</button>
            </div>
            {children}
        </dialog>
    );
}

export default Dialog;

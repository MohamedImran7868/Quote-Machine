import { signOut } from "firebase/auth";
import { useState } from "react";
import SignInDialog from "./auth/SignInDialog.jsx";
import { useUser } from "./auth/useUser.js";
import CategoryPicker from "./CategoryPicker.jsx";
import CollectionsPage from "./collections/CollectionsPage.jsx";
import SaveDialog from "./collections/SaveDialog.jsx";
import { auth } from "./firebase.js";
import QuoteList from "./QuoteList.jsx";

function QuoteMachine() {
    const user = useUser();
    const [page, setPage] = useState("browse");
    const [category, setCategory] = useState("");
    const [refreshCount, setRefreshCount] = useState(0);
    const [isSigningIn, setIsSigningIn] = useState(false);
    const [quoteToSave, setQuoteToSave] = useState(null);

    // Saving a quote while signed out opens sign-in first, then carries on to the save dialog.
    const needsSignIn = isSigningIn || (quoteToSave !== null && !user);

    function closeSignIn() {
        setIsSigningIn(false);
        setQuoteToSave(null);
    }

    return (
        <main className="quote-machine">
            <header className="page-header">
                <h1>Quote Machine</h1>
                <nav className="tabs" aria-label="Pages">
                    <button
                        className="tab"
                        aria-current={page === "browse" ? "page" : undefined}
                        onClick={() => setPage("browse")}
                    >
                        Browse
                    </button>
                    <button
                        className="tab"
                        aria-current={page === "collections" ? "page" : undefined}
                        onClick={() => setPage("collections")}
                    >
                        My collections
                    </button>
                </nav>
                <div className="account">
                    {user && (
                        <>
                            <span className="account-name">{user.displayName || user.email}</span>
                            <button className="link-btn" onClick={() => signOut(auth)}>Sign out</button>
                        </>
                    )}
                    {user === null && (
                        <button className="btn" onClick={() => setIsSigningIn(true)}>Sign in</button>
                    )}
                </div>
            </header>

            {/* Browse stays mounted so the loaded quotes are still there when the user comes back. */}
            <div hidden={page !== "browse"}>
                <div className="controls">
                    <CategoryPicker value={category} onChange={setCategory} />
                    <button className="btn" onClick={() => setRefreshCount(count => count + 1)}>
                        New quotes
                    </button>
                </div>
                {/* A new key starts a fresh list whenever the category changes or the user refreshes. */}
                <QuoteList
                    key={`${category}-${refreshCount}`}
                    category={category}
                    onSave={setQuoteToSave}
                />
            </div>

            {page === "collections" && user && <CollectionsPage key={user.uid} userId={user.uid} />}
            {page === "collections" && user === null && (
                <div className="list-status">
                    <p>Sign in to create collections and see them on any device.</p>
                    <button className="btn" onClick={() => setIsSigningIn(true)}>Sign in</button>
                </div>
            )}

            {needsSignIn && (
                <SignInDialog onClose={closeSignIn} onSignedIn={() => setIsSigningIn(false)} />
            )}
            {quoteToSave && user && (
                <SaveDialog
                    userId={user.uid}
                    quote={quoteToSave}
                    onClose={() => setQuoteToSave(null)}
                />
            )}
        </main>
    );
}

export default QuoteMachine;

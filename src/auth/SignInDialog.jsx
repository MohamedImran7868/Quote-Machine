import {
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signInWithPopup
} from "firebase/auth";
import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import Dialog from "../Dialog.jsx";
import { auth } from "../firebase.js";
import { getAuthErrorMessage } from "./authErrors.js";

function SignInDialog({ onClose, onSignedIn }) {
    const [isNewAccount, setIsNewAccount] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isBusy, setIsBusy] = useState(false);
    const [error, setError] = useState(null);
    const [notice, setNotice] = useState(null);

    async function run(action) {
        setIsBusy(true);
        setError(null);
        setNotice(null);
        try {
            await action();
        } catch (error) {
            console.error("Sign-in error:", error);
            setError(getAuthErrorMessage(error));
        } finally {
            setIsBusy(false);
        }
    }

    function signInWithGoogle() {
        run(async () => {
            await signInWithPopup(auth, new GoogleAuthProvider());
            onSignedIn();
        });
    }

    function handleSubmit(event) {
        event.preventDefault();
        run(async () => {
            const authenticate = isNewAccount
                ? createUserWithEmailAndPassword
                : signInWithEmailAndPassword;
            await authenticate(auth, email, password);
            onSignedIn();
        });
    }

    function resetPassword() {
        if (!email) {
            setNotice(null);
            setError("Enter your email first, then choose \"Forgot password?\".");
            return;
        }
        run(async () => {
            await sendPasswordResetEmail(auth, email);
            setNotice("If that email has an account, a reset link is on its way.");
        });
    }

    function switchMode() {
        setIsNewAccount(isNew => !isNew);
        setError(null);
        setNotice(null);
    }

    const submitLabel = isNewAccount ? "Create account" : "Sign in";

    return (
        <Dialog title={submitLabel} onClose={onClose}>
            <p>Save quotes to your own collections and see them on any device.</p>
            <button type="button" className="btn btn-wide" onClick={signInWithGoogle} disabled={isBusy}>
                <FaGoogle aria-hidden="true" /> Continue with Google
            </button>
            <form className="form" onSubmit={handleSubmit}>
                <label>
                    Email
                    <input
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                    />
                </label>
                <label>
                    Password
                    <input
                        type="password"
                        autoComplete={isNewAccount ? "new-password" : "current-password"}
                        required
                        minLength={isNewAccount ? 6 : undefined}
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                    />
                </label>
                {error && <p role="alert" className="error">{error}</p>}
                {notice && <p role="status">{notice}</p>}
                <button className="btn btn-wide" disabled={isBusy}>{submitLabel}</button>
            </form>
            <div className="dialog-links">
                <button type="button" className="link-btn" onClick={switchMode}>
                    {isNewAccount ? "I already have an account" : "Create an account"}
                </button>
                {!isNewAccount && (
                    <button type="button" className="link-btn" onClick={resetPassword} disabled={isBusy}>
                        Forgot password?
                    </button>
                )}
            </div>
        </Dialog>
    );
}

export default SignInDialog;

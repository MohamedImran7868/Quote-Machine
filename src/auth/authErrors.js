const WRONG_CREDENTIALS = "That email and password don't match an account.";

const MESSAGES = {
    "auth/invalid-credential": WRONG_CREDENTIALS,
    // Projects without email enumeration protection send these two instead.
    "auth/wrong-password": WRONG_CREDENTIALS,
    "auth/user-not-found": WRONG_CREDENTIALS,
    "auth/invalid-email": "Enter a valid email address.",
    "auth/email-already-in-use": "There's already an account with this email. Sign in instead.",
    "auth/weak-password": "Choose a password with at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Please wait a few minutes and try again.",
    "auth/network-request-failed": "Couldn't connect. Check your connection and try again.",
    "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups and try again.",
    "auth/user-disabled": "This account has been disabled."
};

const DISMISSED_CODES = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"];

// Returns null when the person simply closed the Google window.
export function getAuthErrorMessage(error) {
    if (DISMISSED_CODES.includes(error.code)) {
        return null;
    }
    return MESSAGES[error.code] ?? "Something went wrong. Please try again.";
}

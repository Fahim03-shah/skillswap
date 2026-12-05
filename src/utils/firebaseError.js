// Turns Firebase auth error codes into friendly messages
const messages = {
  "auth/invalid-credential": "Invalid email or password.",
  "auth/wrong-password": "Incorrect password.",
  "auth/user-not-found": "No account found with this email.",
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/weak-password": "Password is too weak.",
  "auth/too-many-requests": "Too many attempts. Please try again later.",
  "auth/popup-closed-by-user": "Google sign-in was cancelled.",
  "auth/network-request-failed": "Network error. Check your connection.",
  "auth/missing-email": "Please enter your email address.",
};

const firebaseError = (err) => messages[err?.code] || err?.message || "Something went wrong.";

export default firebaseError;

import {
    initializeApp,
    firebaseConfig,
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    sendSignInLinkToEmail,
} from "./main.js";

// Initialize Firebasestock  
export const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

//  DOM Elements
// buttons
const signUpBtn = document.getElementById("signup-btn");
const signInBtn = document.getElementById("signin-btn");
// sign Up
const signUpEmail = document.getElementById("signup-email");
const signUpPassword = document.getElementById("signup-password");
// sign In
const signInEmail = document.getElementById("signin-email");
const signInPassword = document.getElementById("signin-password");
// Google Sign In
const googleAuthBtn = document.getElementById("google-signup");
// Email Link Sign In
const emailLinkBtn = document.getElementById("email-link");

// Toast function
function showToast(message, type = "success") {
    Toastify({
        text: message,
        duration: 3000,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
            background: type === "success"
                ? "linear-gradient(to right, #4f46e5, #7c3aed)"
                : "linear-gradient(to right, #e11d48, #be123c)",
            borderRadius: "12px",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "14px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
        },
    }).showToast();
}

//  Signup Function
function signup() {
    const email = signUpEmail.value.trim();
    const password = signUpPassword.value.trim();

    if (!email || !password) {
        showToast("Please fill all fields", "error");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            console.log("User created:", userCredential.user);
            showToast("Account created successfully!");
            window.location.replace("E-commerce/index.html");
        })
        .catch((error) => {
            console.error(error);
            showToast(error.message, "error");
        });
}

// Login Function
function login() {
    const email = signInEmail.value.trim();
    const password = signInPassword.value.trim();

    if (!email || !password) {
        showToast("Please fill all fields", "error");
        return;
    }

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            console.log("User signed in:", userCredential.user);
            showToast("Signed in successfully!");
            window.location.replace("E-commerce/index.html");
        })
        .catch((error) => {
            console.error(error);
            showToast(error.message, "error");
        });
}

//  Google Sign-In
const provider = new GoogleAuthProvider();

function googleSignIn() {
    signInWithPopup(auth, provider)
        .then((result) => {
            console.log("Google user:", result.user);
            showToast("Signed in with Google successfully!");
            window.location.replace("E-commerce/index.html");
        })
        .catch((error) => {
            console.error(error);
            showToast(error.message, "error");
        });
}

const actionCodeSettings = {
    // URL you want to redirect back to. The domain (www.example.com) for this
    // URL must be in the authorized domains list in the Firebase Console.
    url: 'http://localhost:5500/E-commerce/index.html#',
    // This must be true.
    handleCodeInApp: true,
    iOS: {
        bundleId: 'com.example.ios'
    },
    android: {
        packageName: 'com.example.android',
        installApp: true,
        minimumVersion: '12'
    },
    // The domain must be configured in Firebase Hosting and owned by the project.
    linkDomain: 'custom-domain.com'
};

function emailLinkSignIn() {
    const email = signInEmail.value.trim();

    if (!email) {
        showToast("Please enter an email address", "error");
        return;
    }

    sendSignInLinkToEmail(auth, email, actionCodeSettings)
        .then(() => {
            showToast("Check your email for the sign-in link!");
        })
        .catch((error) => {
            console.error(error);
            showToast(error.message, "error");
        });
}

// Event Listeners
signUpBtn.addEventListener("click", signup);
signInBtn.addEventListener("click", login);
googleAuthBtn.addEventListener("click", googleSignIn);
emailLinkBtn.addEventListener("click", emailLinkSignIn);



// firestore database 



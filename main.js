import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    sendSignInLinkToEmail,
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore, setDoc,addDoc, doc,collection,deleteDoc} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js"

const firebaseConfig = {
    apiKey: "AIzaSyDVLwcdbCzGgpqv-lHgkv9v-AmQoMNd4qQ",
    authDomain: "fir-auth-451af.firebaseapp.com",
    projectId: "fir-auth-451af",
    storageBucket: "fir-auth-451af.firebasestorage.app",
    messagingSenderId: "1022203719022",
    appId: "1:1022203719022:web:16c55f56301947b979257f",
    measurementId: "G-1DVQ8NE3CR"
};

export {
    initializeApp,
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    sendSignInLinkToEmail,
    firebaseConfig,
    getFirestore,
    setDoc,
    addDoc,
    collection,
    doc,
    deleteDoc
}
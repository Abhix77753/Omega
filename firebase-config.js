import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getDatabase, ref, set, get, child, onValue } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

const firebaseConfig={
    apiKey:"AIzaSyB1BoVi4GzhoneHWhK36QrmS602DR5zH_E",
    authDomain:"abhilashks-f7d2b.firebaseapp.com",
    projectId:"abhilashks-f7d2b",
    storageBucket:"abhilashks-f7d2b.firebasestorage.app",
    messagingSenderId:"419691577962",
    appId:"1:419691577962:web:5c7eb2b102a4140fe08013"
};

const app=initializeApp(firebaseConfig);
const auth=getAuth();
const database=getDatabase(app);

export {auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, database, ref, set, get, child, onValue};
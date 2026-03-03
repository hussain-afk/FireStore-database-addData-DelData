import {
    getFirestore,
    initializeApp,
    firebaseConfig,
    addDoc,
    collection,
    doc,
    deleteDoc
} from "./main.js";
const app = initializeApp(firebaseConfig);

// firestore database 
const db = getFirestore(app);
console.log(db);
// Add a new document in collection "cities"
// Add a new document in collection "cities"

const quoteInput = document.getElementById("quoteInput");
const collectionName = document.getElementById("nameInput");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const quotesList = document.getElementById("quotesList");

addQuoteBtn.addEventListener("click", async () => { // 1. Added async here
    const quote = quoteInput.value.trim();
    const colName = collectionName.value.trim();
    
    if(!colName){
        alert("Please enter a collection name");
        return;
    }

    if (quote) {
        // 2. Capture the document reference from Firebase
        const docRef = await addDoc(collection(db, colName), {
            quote: quote,
            timestamp: new Date()
        });

        const li = document.createElement("li");
        const delBtn = document.createElement("button");
        
        delBtn.addEventListener("click", async () => {
            // 3. Use docRef.id to delete the specific document from Firebase
            await deleteDoc(doc(db, colName, docRef.id));
            li.remove();
            console.log("Deleted document ID:", docRef.id);
        });
        
        delBtn.textContent = "delete";
        li.textContent = quote + " "; 
        
        li.appendChild(delBtn);
        quotesList.appendChild(li);

        quoteInput.value = "";
    }
});






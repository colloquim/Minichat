// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyCkduVj0-Aw0bLWVcDZwQjHN_05b7Or3qU",
    authDomain: "minichat-d8f0b.firebaseapp.com",
    databaseURL: "https://minichat-d8f0b-default-rtdb.firebaseio.com",
    projectId: "minichat-d8f0b",
    storageBucket: "minichat-d8f0b.firebasestorage.app",
    messagingSenderId: "917025988594",
    appId: "1:917025988594:web:df866c9f528d9b16ab956b",
    measurementId: "G-MQ9X9HF43H"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Elements
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const messagesArea = document.querySelector('.messages'); // Updated to match style.css

// Send message
sendButton.addEventListener('click', () => {
    const text = messageInput.value.trim();
    if (text) {
        push(ref(db, 'messages'), {
            text: text,
            timestamp: Date.now(),
            user: "me" // Add a user identifier
        });
        messageInput.value = '';
    }
});

// Listen for new messages
onChildAdded(ref(db, 'messages'), (snapshot) => {
    const message = snapshot.val();
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    
    // In a real app, you'd check who sent the message
    // For this example, we'll just alternate for a visual effect
    const isMe = message.user === "me"; 
    messageElement.classList.add(isMe ? 'me' : 'other');

    messageElement.innerHTML = `
        <div class="bubble">
            ${message.text}
            <small>${new Date(message.timestamp).toLocaleTimeString()}</small>
        </div>
    `;

    messagesArea.appendChild(messageElement);
    messagesArea.scrollTop = messagesArea.scrollHeight; // Auto-scroll to the bottom
});
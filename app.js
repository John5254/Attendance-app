// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";

// Your config
const firebaseConfig = {
  apiKey: "AIzaSyARYJBpEbAfxgR0hmIK1YHafvEHgUrPX-g",
  authDomain: "attendance-app-81a89.firebaseapp.com",
  databaseURL: "https://attendance-app-81a89-default-rtdb.firebaseio.com",
  projectId: "attendance-app-81a89",
  storageBucket: "attendance-app-81a89.firebasestorage.app",
  messagingSenderId: "470666036217",
  appId: "1:470666036217:web:d7dab7a0dfd4d991467328",
  measurementId: "G-6GBTHNE081"
};

// Initialize
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Add person
window.addPerson = function() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const idNumber = document.getElementById("idNumber").value;
  
  if (!name || !phone || !idNumber) {
    alert("Please fill all fields");
    return;
  }
  
  push(ref(db, "attendees"), {
    name: name,
    phone: phone,
    id: idNumber,
    time: new Date().toLocaleString()
  });
  
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("idNumber").value = "";
};

// Real-time display
onValue(ref(db, "attendees"), (snapshot) => {
  const list = document.getElementById("list");
  list.innerHTML = "";
  
  if (!snapshot.exists()) {
    list.innerHTML = "<p>No attendees yet</p>";
    return;
  }
  
  snapshot.forEach((child) => {
    const data = child.val();
    const key = child.key;
    
    const li = document.createElement("li");
    
    li.innerHTML = `
      <strong>${data.name}</strong><br>
      📞 ${data.phone}<br>
      🆔 ${data.id}<br>
      ⏰ ${data.time}<br>
      <button onclick="deletePerson('${key}')">Delete</button>
    `;
    
    list.appendChild(li);
  });
});

// Delete one person
window.deletePerson = function(key) {
  const confirmDelete = confirm("Delete this attendee?");
  if (!confirmDelete) return;
  
  remove(ref(db, "attendees/" + key));
};

// Reset all data
window.resetAll = function() {
  const confirmReset = confirm("Clear ALL attendance?");
  if (!confirmReset) return;
  
  remove(ref(db, "attendees"));
};
// Import Firebase Firestore
import { db } from './firebase.js';
import { collection, addDoc, getDocs } from "firebase/firestore";

// 🔄 Save a reminder to Firestore
async function setReminder() {
  const task = document.getElementById("task").value;
  const date = document.getElementById("date").value;
  const crop = "rice"; // You can make this dynamic later

  try {
    await addDoc(collection(db, "reminders"), {
      userId: "farmer001",
      taskType: task,
      taskDate: new Date(date),
      cropType: crop,
      status: "pending",
      createdAt: new Date()
    });

    document.getElementById("reminderOutput").textContent = `✅ Reminder saved for ${task} on ${date}`;
    loadReminders(); // 🔁 Refresh list after saving
  } catch (error) {
    console.error("❌ Error saving reminder:", error);
    document.getElementById("reminderOutput").textContent = "⚠️ Failed to save reminder.";
  }
}

// 📋 Load all reminders from Firestore and display them
async function loadReminders() {
  const list = document.getElementById("reminderList");
  list.innerHTML = ""; // Clear old list

  try {
    const querySnapshot = await getDocs(collection(db, "reminders"));
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const item = document.createElement("li");
      item.textContent = `🌱 ${data.taskType} on ${new Date(data.taskDate).toLocaleDateString()} (${data.cropType})`;
      list.appendChild(item);
    });
  } catch (error) {
    console.error("❌ Error loading reminders:", error);
    list.innerHTML = "<li>⚠️ Failed to load reminders.</li>";
  }
}

// 🌐 Make functions available to HTML
window.setReminder = setReminder;
window.loadReminders = loadReminders;
window.setReminder = setReminder;
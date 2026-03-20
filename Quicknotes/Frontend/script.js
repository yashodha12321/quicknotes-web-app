// Load notes from localStorage
let notes = [];

// Display Notes
function displayNotes() {
    notes = JSON.parse(localStorage.getItem("notes")) || [];

    let container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach((note, index) => {
        container.innerHTML += `
        <div class="note">
            <p>${note}</p>
            <button onclick="editNote(${index})">Edit</button>
            <button class="delete" onclick="deleteNote(${index})">Delete</button>
        </div>
        `;
    });
}

// Add Note
function addNote() {
    let input = document.getElementById("noteInput");

    if (input.value.trim() === "") return;

    notes.push(input.value);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";
    displayNotes();
}

// Delete Note
function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

// Edit Note
function editNote(index) {
    let newNote = prompt("Edit your note:", notes[index]);

    if (newNote !== null && newNote.trim() !== "") {
        notes[index] = newNote;
        localStorage.setItem("notes", JSON.stringify(notes));
        displayNotes();
    }
}

// Dark Mode Toggle
function toggleMode() {
    document.body.classList.toggle("dark");

    let path = document.getElementById("iconPath");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("mode", "dark");
        path.setAttribute("d", "M5 3a5 5 0 0 0 0 10h6a5 5 0 0 0 0-10z");
    } else {
        localStorage.setItem("mode", "light");
        path.setAttribute("d", "M5 3a5 5 0 0 0 0 10h6a5 5 0 0 0 0-10zm6 9a4 4 0 1 1 0-8 4 4 0 0 1 0 8");
    }
}

// Load Dark Mode + Notes on Page Load
window.onload = function () {
    displayNotes();

    if (localStorage.getItem("mode") === "dark") {
        document.body.classList.add("dark");
    }
};

// Enter key to add note
document.getElementById("noteInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addNote();
    }
});
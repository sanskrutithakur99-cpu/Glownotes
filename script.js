function addNote() {

    let noteText = document.getElementById("noteText").value;

    if (noteText === "") {
        alert("Please write something!");
        return;
    }

    createNote(noteText);

    saveNote(noteText);

    document.getElementById("noteText").value = "";
}

function createNote(text) {

    let note = document.createElement("div");

    note.classList.add("note");

    let currentDate = new Date();

let time = currentDate.toLocaleString();

note.innerHTML = `
    <small>${time}</small>

    <p>${text}</p>

    <button onclick="pinNote(this)">
    📌 Pin
</button>

<button onclick="editNote(this)">
    Edit
</button>

<button class="delete-btn" onclick="deleteNote(this)">
    Delete
</button>
`;

    document.getElementById("notesContainer").appendChild(note);
}

function deleteNote(button) {

    let noteText = button.parentElement.querySelector("p").innerText;

    removeNote(noteText);

    button.parentElement.remove();
}

function saveNote(note) {

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.push(note);

    localStorage.setItem("notes", JSON.stringify(notes));
}

function removeNote(noteText) {

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes = notes.filter(note => note !== noteText);

    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.forEach(note => {
        createNote(note);
    });
}

loadNotes();

function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

}
function editNote(button) {

    let noteParagraph = button.parentElement.querySelector("p");

    let newText = prompt("Edit your note:", noteParagraph.innerText);

    if (newText !== null && newText !== "") {

        let oldText = noteParagraph.innerText;

        noteParagraph.innerText = newText;

        let notes = JSON.parse(localStorage.getItem("notes")) || [];

        let index = notes.indexOf(oldText);

        if (index !== -1) {
            notes[index] = newText;
        }

        localStorage.setItem("notes", JSON.stringify(notes));
    }
}

function changeTheme(theme) {

    document.body.classList.remove(
        "blue-theme",
        "purple-theme",
        "dark-theme"
    );

    if (theme === "blue") {
        document.body.classList.add("blue-theme");
    }

    else if (theme === "purple") {
        document.body.classList.add("purple-theme");
    }

    else if (theme === "dark") {
        document.body.classList.add("dark-theme");
    }
}
const input = document.getElementById("noteField");
const list = document.getElementById("noteList");
const warn = document.getElementById("warn");
const btn = document.getElementById("saveBtn");

let data = JSON.parse(localStorage.getItem("quickNotes")) || [];

btn.addEventListener("click", saveNote);

function saveNote() {
    if (input.value.trim() === "") {
        warn.textContent = "Please enter a note";
        return;
    }

    warn.textContent = "";

    const noteObj = {
        id: Date.now(),
        text: input.value
    };

    data.push(noteObj);
    localStorage.setItem("quickNotes", JSON.stringify(data));
    input.value = "";
    renderNotes();
}

function renderNotes() {
    list.innerHTML = "";

    data.forEach(note => {
        const li = document.createElement("li");

        const p = document.createElement("p");
        p.textContent = note.text;

        const actions = document.createElement("div");
        actions.className = "actions";

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editNote(note.id);

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "remove";
        del.onclick = () => deleteNote(note.id);

        actions.append(edit, del);
        li.append(p, actions);
        list.append(li);
    });
}

function deleteNote(id) {
    data = data.filter(n => n.id !== id);
    localStorage.setItem("quickNotes", JSON.stringify(data));
    renderNotes();
}

function editNote(id) {
    const note = data.find(n => n.id === id);
    const updated = prompt("Update note:", note.text);

    if (updated && updated.trim() !== "") {
        note.text = updated;
        localStorage.setItem("quickNotes", JSON.stringify(data));
        renderNotes();
    }
}

renderNotes();

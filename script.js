const notesList = document.getElementById('notes-list');
const saveBtn = document.getElementById('save-btn');
const searchBar = document.getElementById('search-bar');

let notes = JSON.parse(localStorage.getItem('premium-notes')) || [];

function saveToLocal() {
    localStorage.setItem('premium-notes', JSON.stringify(notes));
}

function renderNotes(filterText = '') {
    notesList.innerHTML = '';
    
    const filtered = notes.filter(note => 
        note.title.toLowerCase().includes(filterText.toLowerCase()) ||
        note.content.toLowerCase().includes(filterText.toLowerCase())
    );

    filtered.forEach((note, index) => {
        const card = document.createElement('div');
        card.className = `note-card ${note.category}`;
        card.innerHTML = `
            <small>${note.category}</small>
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <div class="card-footer">
                <button onclick="editNote(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;
        notesList.appendChild(card);
    });
}

saveBtn.addEventListener('click', () => {
    const title = document.getElementById('note-title').value;
    const category = document.getElementById('note-category').value;
    const content = document.getElementById('note-content').value;

    if (title && content) {
        notes.push({ title, category, content });
        saveToLocal();
        renderNotes();
        // Clear inputs
        document.getElementById('note-title').value = '';
        document.getElementById('note-content').value = '';
    }
});

function deleteNote(index) {
    notes.splice(index, 1);
    saveToLocal();
    renderNotes();
}

function editNote(index) {
    const note = notes[index];
    document.getElementById('note-title').value = note.title;
    document.getElementById('note-category').value = note.category;
    document.getElementById('note-content').value = note.content;
    deleteNote(index);
}

searchBar.addEventListener('input', (e) => renderNotes(e.target.value));

renderNotes();
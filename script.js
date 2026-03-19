const addBox = document.querySelector(".add-box");
const popupBox = document.querySelector(".popup-box");
const closeIcon = popupBox.querySelector("header i");
const addBtn = document.querySelector("#adminBtn");
const titleTag = document.querySelector(".row-title input");
const descTag = document.querySelector(".row-description textarea");
const wrapper = document.querySelector(".wrapper");

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const notes = JSON.parse(localStorage.getItem("notes") || "[]");

// open popup
addBox.addEventListener("click", () => {
  popupBox.classList.add("show");
});

// close popup
closeIcon.addEventListener("click", () => {
  titleTag.value = "";
  descTag.value = "";
  popupBox.classList.remove("show");
});

// show notes function
function showNotes() {
  document.querySelectorAll(".note").forEach(note => note.remove());

  notes.forEach((note, index) => {
    let liTag = `<li class="note">
        <div class="details">
            <p>${note.title}</p>
            <span>${note.description}</span>
        </div>

        <div class="bottom-content">
            <span>${note.date || ""}</span>

            <div class="settings">
                <i onclick="toggleMenu(this)" class="fa-solid fa-ellipsis"></i>
                <ul class="menu">
                    <li onclick="editNote(${index})">
                        <i class="fa-solid fa-pen"></i> Edit
                    </li>
                    <li onclick="deleteNote(${index})">
                        <i class="fa-solid fa-trash"></i> Delete
                    </li>
                </ul>
            </div>
        </div>
    </li>`;

    addBox.insertAdjacentHTML("afterend", liTag);
  });
}

function toggleMenu(elem){
  elem.parentElement.classList.toggle("active");
}

// edit 
let editIndex = null;
function editNote(index) {
  editIndex = index;
  titleTag.value = notes[index].title;
  descTag.value = notes[index].description;

  popupBox.classList.add("show");
}

// delete
function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}

// add new note
addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  let noteTitle = titleTag.value;
  let noteDesc = descTag.value;

  let noteInfo;

  if (noteTitle || noteDesc) {
    let dateObj = new Date(),
      month = months[dateObj.getMonth()],
      day = dateObj.getDate();
      year = dateObj.getFullYear();

    noteInfo = {
      title: noteTitle,
      description: noteDesc,
      date: `${month} ${day}, ${year}`,
    };
  }

  if (noteInfo) {
    notes.push(noteInfo);
    localStorage.setItem("notes", JSON.stringify(notes));
  }
  closeIcon.click();
  showNotes();
});

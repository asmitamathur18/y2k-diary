const quotes = [
  "loading feelings...",
  "brb crying",
  "mentally in 2004",
  "songs understand me better",
  "heart = buffering"
];

const quoteEl = document.getElementById("quote");
quoteEl.innerText = quotes[Math.floor(Math.random() * quotes.length)];

const entriesDiv = document.getElementById("entries");

function loadEntries() {
  const data = JSON.parse(localStorage.getItem("diary")) || [];
  entriesDiv.innerHTML = "";
  data.forEach(e => showEntry(e));
}

function addEntry() {
  const text = document.getElementById("entry").value;
  const mood = document.getElementById("mood").value;
  if (text.trim() === "") return;

  const entry = {
    text,
    mood,
    date: new Date().toLocaleString()
  };

  const data = JSON.parse(localStorage.getItem("diary")) || [];
  data.unshift(entry);
  localStorage.setItem("diary", JSON.stringify(data));

  showEntry(entry);
  document.getElementById("entry").value = "";
}

function showEntry(e) {
  const div = document.createElement("div");
  div.className = `entry ${e.mood}`;
  div.innerHTML = `
    <div class="date">${e.date}</div>
    <p>${e.text}</p>
  `;
  entriesDiv.appendChild(div);
}

loadEntries();

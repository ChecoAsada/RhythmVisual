const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let notes = [];
let score = 0;

function spawnNote() {
  notes.push({ x: 800, y: 200 });
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < notes.length; i++) {
    notes[i].x -= 4;
    ctx.fillStyle = "#6cf";
    ctx.beginPath();
    ctx.arc(notes[i].x, notes[i].y, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  notes = notes.filter(n => n.x > -10);

  ctx.fillStyle = "#fff";
  ctx.fillText("Score: " + score, 10, 20);

  requestAnimationFrame(update);
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    for (let note of notes) {
      if (note.x >= 380 && note.x <= 420) {
        score += 100;
        note.x = -100; // remove note
        break;
      }
    }
  }
});

setInterval(spawnNote, 1500);
update();

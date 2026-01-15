const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let tekenen = false;

canvas.addEventListener("mousedown", () => {
  tekenen = true;
  ctx.beginPath();
  ctx.moveTo(x, y);
});

canvas.addEventListener("mouseup", () => {
  tekenen = false;
});

canvas.addEventListener("mousemove", (e) => {
  if (!tekenen) return;

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  ctx.lineTo(x, y);
  ctx.stroke();
});
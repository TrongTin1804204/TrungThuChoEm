// script_full.js - clean, readable version
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
let w, h, stars = [];

function resizeCanvas() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
  stars = [];
  const numStars = Math.floor(w * h / 2000);
  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      radius: 0.6 * Math.random() + 0.15,
      alpha: 0.8 * Math.random() + 0.1,
      twinkle: 0.02 * Math.random() + 0.003
    });
  }
}

function drawStars() {
  stars.forEach(star => {
    star.alpha += (Math.random() > 0.5 ? 1 : -1) * star.twinkle;
    star.alpha = Math.max(0.1, Math.min(1, star.alpha));
    ctx.beginPath();
    ctx.globalAlpha = star.alpha;
    ctx.fillStyle = "white";
    ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

function loop() {
  ctx.clearRect(0, 0, w, h);
  drawStars();
  requestAnimationFrame(loop);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
loop();

// App UI
const messageBox = document.getElementById("message");
const inviteBox = document.getElementById("invite-box");
const wishPopup = document.getElementById("wish-popup");
const lanternContainer = document.getElementById("lantern-container");
const btnOk = document.getElementById("btn-ok");
const btnNo = document.getElementById("btn-no");
const inviteText = document.getElementById("invite-text");
const bgMusic = document.getElementById("bg-music");

let lanternClickable = false;

// Content (you can edit these)
const data = {
  sentences: [
    "🌕✨ Trung Thu an lành Ngân iu của anh ✨🌕",
    "Chúc em yêu luôn vui vẻ, hạnh phúc và sẽ bên anh mãi mãi 💖🎑",
    "Ngắm trăng, nắm tay và đi dạo dưới ánh đèn lồng.",
    "Và anh có một câu hỏi cho em nè hihi",
    "Chuẩn bị sẵn sàng nha, anh hỏi nè"
  ],
  wishes: [
    "Chúc bé iu của anh luôn mạnh khỏe và hạnh phúc.",
    "Mong mọi ước mơ của bé iuu đều thành hiện thực.",
    "Anh sẽ mãi ở bên em.",
    "Chúc em iu luôn sáng như trăng rằm!",
    "Chúc em iu sắp tới thi đạt kết quả cao!"
  ],
  invite: "Em cho anh chính thức tìm hiểu em nhé?",
  noTexts: [
    "Hong là có nhaa =)))",
    "Không được thì buồn lắm 😢",
    "Đồng ý đi mà 🥺",
    "Thôi mà, năn nỉ đó 😩",
    "Năn nỉ lần cuối nè =((",
    "Lần cuối của cuối nữa nè",
    "Lần cuối của cuối cuả cuối nữa nè",
  ]
};

inviteText.textContent = data.invite;

// message flow
let currentSentence = 0;
function showSentence(text) {
  messageBox.innerHTML = "";
  const words = text.split(" ");
  words.forEach((w, i) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = w;
    messageBox.appendChild(span);
    setTimeout(() => span.classList.add("show"), 300 * i);
  });

  const delay = 300 * words.length + 1500;
  setTimeout(() => {
    currentSentence++;
    if (currentSentence < data.sentences.length) {
      showSentence(data.sentences[currentSentence]);
    } else {
      // show invite box
      inviteBox.style.display = "block";
    }
  }, delay);
}

showSentence(data.sentences[currentSentence]);

// Buttons
btnOk.addEventListener("click", () => {
  inviteBox.style.display = "none";
  lanternClickable = true;
  lanternContainer.style.pointerEvents = "auto";
  // add a few initial lanterns
  for (let i = 0; i < 6; i++) createLantern();
  // try to play music
  if (bgMusic && bgMusic.paused) {
    bgMusic.play().catch(() => { });
  }
});
btnOk.onclick = () => {
  inviteBox.style.display = "none";
  message.style.display = "none";   // ẩn dòng cuối cùng
  hint.style.opacity = 1;           // hiện gợi ý
  lanternInterval = setInterval(createLantern, 2000); // bắt đầu thả đèn
};


let noIndex = 0;
btnNo.addEventListener("click", (e) => {
  btnNo.classList.add("shake");
  btnNo.textContent = data.noTexts[noIndex];
  noIndex = (noIndex + 1) % data.noTexts.length;
  setTimeout(() => btnNo.classList.remove("shake"), 3000);
});

// Lantern creation
function createLantern() {
  const e = document.createElement("img");
  e.src = "den.png"; // make sure den.png is in same folder
  e.className = "lantern";
  const left = Math.random() * 90;
  e.style.left = left + "vw";
  const size = 30 + Math.random() * 60;
  e.style.width = size + "px";
  e.style.bottom = "-20px";
  lanternContainer.appendChild(e);

  const translateX = (Math.random() - 0.5) * 100; // sideways drift
  const duration = 8000 + Math.random() * 8000;

  e.animate([
    { transform: "translate(0,0)", opacity: 1 },
    { transform: "translate(" + translateX + "px, -120vh)", opacity: 0 }
  ], { duration: duration, easing: "linear", fill: "forwards" });

  // click to show wish
  e.addEventListener("click", (evt) => {
    if (!lanternClickable) return;
    const w = data.wishes[Math.floor(Math.random() * data.wishes.length)];
    wishPopup.textContent = w;
    wishPopup.style.display = "block";
    setTimeout(() => wishPopup.style.display = "none", 5000);
  });

  // remove after duration
  setTimeout(() => {
    try { lanternContainer.removeChild(e); } catch (err) { }
  }, duration + 1000);
}

// spawn lanterns periodically but only clickable after ok
setInterval(() => {
  createLantern();
}, 2500);

// small hint to show interaction
setTimeout(() => {
  const hint = document.createElement("div");
  hint.id = "hint";
  document.body.appendChild(hint);
  setTimeout(() => { hint.style.opacity = 1; }, 200);
  setTimeout(() => { hint.style.opacity = 0; setTimeout(() => hint.remove(), 500); }, 7000);
}, 1000);

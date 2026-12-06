let quotes = [
  { q: "“Your dreams are not too big. <b>Your steps are just too small.</b> Start today.”", a: "— FOR EVERY STUDENT DREAMER" },
  { q: "“Every flower blooms in its own time. <b>Your career will too.</b>”", a: "— BLOOM • GROW • SHINE" },
  { q: "“Don’t wait for opportunity. <b>Create it with your resume.</b>”", a: "— YOUR FUTURE STARTS HERE" },
  { q: "“One resume can change <b>your whole story.</b> Make it beautiful.”", a: "— DREAM BEYOND THE REAL" }
];
let qi = 0;
let dots = document.querySelectorAll('#dots i');
let qEl = document.getElementById('quoteText');
let aEl = document.getElementById('quoteAuthor');

function showQ(i) {
  qi = i;
  qEl.style.opacity = 0;
  setTimeout(() => {
    qEl.innerHTML = quotes[qi].q;
    aEl.innerText = quotes[qi].a;
    qEl.style.opacity = 1;
  }, 250);
  dots.forEach((d, j) => d.className = j === qi ? 'on' : '');
}

function setQ(i) { showQ(i); }
setInterval(() => { showQ((qi + 1) % quotes.length); }, 4500);

function goApp() {
  window.location.href = '../dashboard/dashboard.html';
}

// Mostrar secções ao fazer scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Botão de voto: mensagens e confetti
const msgs = [
  "Voto registado! A D. Arminda já sabia.",
  "GOOOLO! Mais um voto no fundo das redes.",
  "Voto contado. A Comissão do Senhor da Santa Cruz aprova.",
  "Obrigado! Levante o seu bife do vazio no Talho Duarte… ou no Santos.",
  "Voto recebido nos CTT. Chega em 3 a 5 dias úteis.",
  "Os Morcegos da Noite agradecem o seu apoio.",
  "Já chega, só conta um voto por pessoa. Mas a intenção é bonita.",
];
let clicks = 0;
const btn = document.getElementById("voteBtn");
const out = document.getElementById("voteMsg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

btn.addEventListener("click", () => {
  out.textContent = msgs[Math.min(clicks, msgs.length - 1)];
  clicks++;
  if (!reduceMotion) confetti();
});

function confetti() {
  const colors = ["#ffd23f", "#0089d5", "#ffffff", "#0a2c5a"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
    c.style.animationDelay = Math.random() * 0.3 + "s";
    document.body.appendChild(c);
    c.addEventListener("animationend", () => c.remove());
  }
}

// Boletim de voto: marca a cruz e celebra
const ballot = document.getElementById("ballot");
const ballotMsg = document.getElementById("ballotMsg");
ballot.addEventListener("click", () => {
  const voted = ballot.getAttribute("aria-pressed") === "true";
  ballot.setAttribute("aria-pressed", String(!voted));
  ballotMsg.textContent = voted
    ? "Voto anulado. A Beatriz já está a preparar um recurso."
    : "Voto válido! Contagem: 100% Beatriz Negrão. Eleita à primeira volta.";
  if (!voted && !reduceMotion) confetti();
});

// CTA fixo: aparece depois do topo e esconde-se no boletim
const sticky = document.querySelector(".sticky-cta");
const hero = document.querySelector(".hero");
const votar = document.getElementById("votar");
let heroGone = false, atBallot = false;
const update = () => sticky.classList.toggle("is-shown", heroGone && !atBallot);
new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting; update(); }).observe(hero);
new IntersectionObserver(([e]) => { atBallot = e.isIntersecting; update(); }).observe(votar);

// ---------------------------------------------------------------------------
// Studacad coming-soon page — edit these settings before going live.
// ---------------------------------------------------------------------------
const CONFIG = {
  // Launch moment in Botswana time (CAT, UTC+02:00).
  launchDate: "2027-01-11T08:00:00+02:00",

  // Where "Notify me" sign-ups are sent. Paste a form endpoint that accepts
  // JSON POSTs (e.g. Formspree, Getform, a Supabase edge function). While it
  // is empty, the button opens the visitor's email app addressed to
  // `contactEmail` instead, so no sign-up is ever silently dropped.
  notifyEndpoint: "",

  contactEmail: "hello@studacad.com",
};

// ---------- Rotating headline ----------
const words = [
  "coming soon",
  "one tap away",
  "made for PSLE",
  "made for JCE",
  "made for BGCSE",
  "coming soon",
];
const rotator = document.getElementById("rotator");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (rotator && !reduceMotion) {
  let index = 0;
  setInterval(() => {
    rotator.classList.add("out");
    setTimeout(() => {
      index = (index + 1) % words.length;
      rotator.textContent = words[index];
      rotator.classList.remove("out");
    }, 350);
  }, 2600);
}

// ---------- Countdown ----------
const countdown = document.getElementById("countdown");
const target = new Date(CONFIG.launchDate).getTime();
const cells = {};
countdown.querySelectorAll("[data-unit]").forEach((el) => {
  cells[el.dataset.unit] = el;
});

function setCell(unit, value) {
  const text = String(value).padStart(2, "0");
  const el = cells[unit];
  if (el.textContent === text) return;
  el.textContent = text;
  el.classList.remove("tick");
  void el.offsetWidth; // restart the animation
  el.classList.add("tick");
}

function updateCountdown() {
  const remaining = target - Date.now();
  if (remaining <= 0) {
    countdown.classList.add("launched");
    countdown.textContent = "We're live — welcome to Studacad! 🎉";
    clearInterval(timer);
    return;
  }
  const seconds = Math.floor(remaining / 1000);
  setCell("days", Math.floor(seconds / 86400));
  setCell("hours", Math.floor((seconds % 86400) / 3600));
  setCell("minutes", Math.floor((seconds % 3600) / 60));
  setCell("seconds", seconds % 60);
}
const timer = setInterval(updateCountdown, 1000);
updateCountdown();

// ---------- Notify form ----------
const form = document.getElementById("notify");
const note = document.getElementById("form-note");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = form.elements.email;
  const email = input.value.trim();
  form.classList.remove("error");

  if (!emailPattern.test(email)) {
    void form.offsetWidth;
    form.classList.add("error");
    note.classList.remove("success");
    note.textContent = "Please enter a valid email address.";
    input.focus();
    return;
  }

  if (!CONFIG.notifyEndpoint) {
    const subject = encodeURIComponent("Notify me when Studacad launches");
    const body = encodeURIComponent(`Please add ${email} to the Studacad launch list.`);
    window.location.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    note.classList.add("success");
    note.textContent = "Your email app should open — just press send and you're on the list.";
    return;
  }

  const button = form.querySelector("button");
  button.disabled = true;
  note.classList.remove("success");
  note.textContent = "Adding you to the list…";
  try {
    const response = await fetch(CONFIG.notifyEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, source: "coming-soon" }),
    });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    note.classList.add("success");
    note.textContent = "You're on the list! We'll email you the moment we launch. 🎉";
  } catch {
    note.textContent = `Something went wrong. Please try again or email ${CONFIG.contactEmail}.`;
  } finally {
    button.disabled = false;
  }
});

// ---------- Contact + year ----------
const contact = document.getElementById("contact-link");
contact.href = `mailto:${CONFIG.contactEmail}`;
contact.textContent = CONFIG.contactEmail;
document.getElementById("year").textContent = new Date().getFullYear();

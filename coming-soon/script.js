// ---------------------------------------------------------------------------
// Studacad coming-soon page: edit these settings before going live.
// ---------------------------------------------------------------------------
const CONFIG = {
  // Launch moment in Botswana time (CAT, UTC+02:00). Placeholder date.
  launchDate: "2027-01-11T08:00:00+02:00",

  // Where "Notify me" sign-ups are sent: a form endpoint that accepts JSON
  // POSTs (e.g. Formspree, a Supabase edge function). While it is empty, the
  // button opens the visitor's email app addressed to `contactEmail`, so no
  // sign-up is ever silently dropped.
  notifyEndpoint: "",

  contactEmail: "hello@studacad.com",
};

document.documentElement.classList.add("js");

// ---------- Highlighter sweep: one row after another ----------
document.querySelectorAll(".grades tbody tr").forEach((row, index) => {
  row.style.setProperty("--row", index);
});

// ---------- Countdown in the remark ----------
const remark = document.getElementById("remark");
const target = new Date(CONFIG.launchDate).getTime();
const cells = {};
remark.querySelectorAll("[data-unit]").forEach((el) => {
  cells[el.dataset.unit] = el;
});

function updateCountdown() {
  const remaining = target - Date.now();
  if (remaining <= 0) {
    remark.classList.add("launched");
    remark.textContent = "Open now. Welcome to Studacad.";
    clearInterval(timer);
    return;
  }
  const seconds = Math.floor(remaining / 1000);
  const values = {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
  for (const [unit, value] of Object.entries(values)) {
    cells[unit].textContent = String(value).padStart(2, "0");
  }
}
const timer = setInterval(updateCountdown, 1000);
updateCountdown();

// ---------- Signature line (waitlist) ----------
const form = document.getElementById("notify");
const note = document.getElementById("form-note");
const input = form.elements.email;
const button = form.querySelector("button");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setNote(text, state) {
  form.classList.toggle("error", state === "error");
  note.classList.toggle("success", state === "success");
  input.setAttribute("aria-invalid", state === "error" ? "true" : "false");
  note.textContent = text;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = input.value.trim();

  if (!email) {
    setNote("Enter your email so we can tell you when we open.", "error");
    input.focus();
    return;
  }

  if (!emailPattern.test(email)) {
    setNote("That email doesn’t look complete. Check it and try again, e.g. name@example.com.", "error");
    input.focus();
    return;
  }

  if (!CONFIG.notifyEndpoint) {
    const subject = encodeURIComponent("Notify me when Studacad opens");
    const body = encodeURIComponent(`Please add ${email} to the Studacad launch list.`);
    window.location.href = `mailto:${CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    setNote("Your email app should open with a message ready. Press send and you’re on the list.", "success");
    return;
  }

  button.disabled = true;
  setNote("Adding you to the list…");
  try {
    const response = await fetch(CONFIG.notifyEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, source: "coming-soon" }),
    });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    setNote("Signed. We’ll email you once, the day Studacad opens.", "success");
  } catch {
    setNote(`We couldn’t save that just now. Try again, or email ${CONFIG.contactEmail}.`, "error");
  } finally {
    button.disabled = false;
  }
});

// ---------- Contact and year ----------
const contact = document.getElementById("contact-link");
contact.href = `mailto:${CONFIG.contactEmail}`;
contact.textContent = CONFIG.contactEmail;
document.getElementById("year").textContent = new Date().getFullYear();

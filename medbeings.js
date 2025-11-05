document.getElementById("year").innerText = new Date().getFullYear();

function scrollToFounders() {
  document.getElementById("foundersSection").scrollIntoView({ behavior: "smooth" });
}

// Simulated instant consult
document.getElementById("startConsult").addEventListener("click", () => {
  const q = document.getElementById("symptomInput").value.trim();
  const out = document.getElementById("consultResult");
  if (!q) {
    out.innerText = "Please type your symptoms first.";
    return;
  }
  out.innerHTML = "Analyzing...";
  setTimeout(() => {
    let suggestion = "";
    const lower = q.toLowerCase();
    if (lower.includes("fever")) suggestion = "Possible infection or viral illness.";
    else if (lower.includes("pain")) suggestion = "Mild pain detected. Rest and hydrate.";
    else suggestion = "Non-specific symptoms. Please consult a doctor.";
    out.innerHTML = `<strong>AI Triage (simulated)</strong><br>${suggestion}`;
  }, 900);
});

// Chat system
function appendMsg(text, who) {
  const el = document.createElement("div");
  el.className = "msg " + (who === "user" ? "user" : "bot");
  el.innerText = text;
  const chatWindow = document.getElementById("chatWindow");
  chatWindow.appendChild(el);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function sendMessage() {
  const t = document.getElementById("chatInput");
  const v = t.value.trim();
  if (!v) return;
  appendMsg(v, "user");
  t.value = "";
  setTimeout(() => {
    let resp = "I’m a demo assistant. For serious symptoms, consult your doctor.";
    if (v.toLowerCase().includes("fever")) resp = "Monitor your temperature and stay hydrated.";
    appendMsg(resp, "bot");
  }, 800);
}

function clearChat() {
  document.getElementById("chatWindow").innerHTML = "";
  appendMsg("Hello! I'm MedBeing's assistant. Describe your symptoms or ask a question.", "bot");
}

// Appointment form
const form = document.getElementById("appointmentForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const full = document.getElementById("fullname").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const spec = document.getElementById("specialty").value;
  if (!full || !date || !time) {
    alert("Please fill name, date, and time!");
    return;
  }
  alert(`Appointment confirmed for ${full}\n${spec}\n${date} ${time}`);
  form.reset();
});

function resetForm() {
  form.reset();
}

document.getElementById("bookNow").addEventListener("click", () => {
  document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
});

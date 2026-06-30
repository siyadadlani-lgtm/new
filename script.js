// ============================================
// DAD'S EMERGENCY VADA PAV LOCATOR
// ============================================

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=vada+pav+near+me";

// ---- 100+ dad-joke style loading messages ----
const JOKES = [
  "Consulting the Potato Council…",
  "Calculating Pav-ximity…",
  "Checking carb deficiency…",
  "Locating happiness…",
  "Emergency snack protocol initiated…",
  "We have alerted the Vada Response Team…",
  "Measuring spice tolerance…",
  "Negotiating with the chutney…",
  "Cross-referencing potato satellites…",
  "Asking the pav for directions…",
  "Bribing the frying oil to hurry up…",
  "Scanning for nearby happiness vendors…",
  "Re-heating dad's enthusiasm…",
  "Triangulating the smell of garlic chutney…",
  "Convincing the onions to stay calm…",
  "Calibrating the Hunger-O-Meter…",
  "Double-checking the potato's credentials…",
  "Polishing the frying pan…",
  "Waking up the street vendor's intuition…",
  "Whisking up some good vibes…",
  "Verifying mustard seed authenticity…",
  "Counting calories (just kidding, we stopped)…",
  "Summoning the spirit of Mumbai's streets…",
  "Asking Google nicely…",
  "Untangling GPS spaghetti…",
  "Reticulating potato splines…",
  "Spinning the chai kettle for luck…",
  "Checking if dad has had lunch…",
  "Running a background check on nearby stalls…",
  "Deploying the emergency napkin squad…",
  "Adjusting the spice dial to 'Dad-friendly'…",
  "Pre-heating the universe…",
  "Synchronizing with the nearest tava…",
  "Decoding the secret chutney recipe…",
  "Convincing satellites to care about snacks…",
  "Performing potato due diligence…",
  "Asking a pigeon for directions…",
  "Recalibrating happiness coordinates…",
  "Searching… searching… still hungry…",
  "Consulting ancient vada pav scrolls…",
  "Initiating Operation: Golden Crunch…",
  "Checking weather conditions for optimal crunch…",
  "Whispering sweet nothings to the potato…",
  "Fact-checking 'best vada pav in town' claims…",
  "Aligning the stars (and the onions)…",
  "Locating the nearest emergency exit (from hunger)…",
  "Verifying the pav is sufficiently fluffy…",
  "Running 1.21 gigawatts through the fryer…",
  "Pinging nearby chai stalls for backup…",
  "Asking the council if dad deserves two…",
  "Tuning into the frequency of fried food…",
  "Booting up snack-detection radar…",
  "Persuading the queue to move faster…",
  "Engaging maximum crunch protocol…",
  "Reviewing dad's snack history for context…",
  "Sending a carrier pigeon to the nearest thela…",
  "Confirming the chutney-to-pav ratio…",
  "Stretching the dough of destiny…",
  "Loading extra garlic chutney, just in case…",
  "Verifying potato has reached peak fluffiness…",
  "Activating the secret family recipe sensor…",
  "Checking if this counts as a balanced meal…",
  "Spoiler: it does…",
  "Consulting grandma's secret spice blend…",
  "Mapping the golden-brown frontier…",
  "Asking the universe for extra crispy…",
  "Detecting nearby aroma clouds…",
  "Running quality control on the green chutney…",
  "Pre-approving dad's craving…",
  "Initiating snack emergency broadcast…",
  "Powering up the tummy rumble sensor…",
  "Cross-checking with the Ministry of Fried Food…",
  "Engaging hunger-seeking missile…",
  "Decrypting the location of pure joy…",
  "Asking three uncles for directions (as is tradition)…",
  "Verifying that this is, in fact, an emergency…",
  "Confirming dad's smile is imminent…",
  "Loading more dad jokes (you're welcome)…",
  "Spinning up the potato mainframe…",
  "Checking if the vendor remembers dad…",
  "They probably do. Dad's a regular…",
  "Optimizing route for maximum deliciousness…",
  "Reconfirming pav freshness levels…",
  "Issuing official Vada Pav Clearance…",
  "Almost there… the potato is excited too…",
  "Final taste-test simulation running…",
  "Aligning chutney spice with dad's mood…",
  "Verifying we haven't run out of napkins…",
  "Asking the fryer for one more favor…",
  "Securing emergency backup pav (just in case)…",
  "Running the numbers: more vada pav = more happiness…",
  "Confirming this is the best decision today…",
  "Patching potato firmware update…",
  "Rebooting hunger pangs for accuracy…",
  "Locating dad's happy place…",
  "It's here. It's always vada pav…",
  "Performing one final crunch test…",
  "Dispatching the Vada Response Team for real this time…",
  "Wrapping it all up in newspaper, for nostalgia…",
  "Final calculations: 100% worth it…",
  "Mission status: deliciously close…",
];

// ---- carb meter messages ----
const METER_READINGS = [
  { pct: 78, label: "Reading: Dangerously Low on Vada Pav" },
  { pct: 92, label: "Reading: Emergency Levels Reached" },
  { pct: 65, label: "Reading: Mild Craving Detected" },
  { pct: 99, label: "Reading: Send Help (and Pav) Immediately" },
];

let activeJokeTimer = null;
let progressTimer = null;

// ============================================
// AMBIENT FLOATING CRUMBS
// ============================================
function spawnCrumbs(){
  const field = document.getElementById("crumbs");
  const symbols = ["·", "•", "·", "○"];
  for (let i = 0; i < 14; i++){
    const c = document.createElement("span");
    c.className = "crumb-particle";
    c.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = 10 + Math.random() * 10 + "px";
    const duration = 12 + Math.random() * 14;
    c.style.animationDuration = duration + "s";
    c.style.animationDelay = (Math.random() * duration * -1) + "s";
    field.appendChild(c);
  }
}

// ============================================
// SCREEN SWITCHING
// ============================================
function showScreen(id){
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("is-active");
  });
  const target = document.getElementById(id);
  target.classList.add("is-active");
}

// ============================================
// LOADING SEQUENCE
// ============================================
function startLoadingSequence(){
  showScreen("screen-loading");

  const jokeEl = document.getElementById("loadingJoke");
  const progressBar = document.getElementById("progressBar");
  const percentEl = document.getElementById("loadingPercent");

  // shuffle a fresh subset of jokes for this run
  const shuffled = [...JOKES].sort(() => Math.random() - 0.5);
  let jokeIndex = 0;
  jokeEl.textContent = shuffled[0];

  const totalDuration = 4200; // ms
  const jokeInterval = 800;
  let elapsed = 0;

  activeJokeTimer = setInterval(() => {
    elapsed += jokeInterval;
    jokeIndex = (jokeIndex + 1) % shuffled.length;
    jokeEl.classList.add("is-swapping");
    setTimeout(() => {
      jokeEl.textContent = shuffled[jokeIndex];
      jokeEl.classList.remove("is-swapping");
    }, 220);
  }, jokeInterval);

  // progress bar
  const start = performance.now();
  function tick(now){
    const t = Math.min(1, (now - start) / totalDuration);
    const pct = Math.round(t * 100);
    progressBar.style.width = pct + "%";
    percentEl.textContent = pct + "%";
    if (t < 1){
      progressTimer = requestAnimationFrame(tick);
    } else {
      clearInterval(activeJokeTimer);
      setTimeout(showSuccess, 250);
    }
  }
  progressTimer = requestAnimationFrame(tick);
}

// ============================================
// SUCCESS SCREEN + CONFETTI
// ============================================
function showSuccess(){
  showScreen("screen-success");
  launchConfetti();
}

function launchConfetti(){
  const field = document.getElementById("confettiField");
  field.innerHTML = "";
  const colors = ["#E0A526", "#C1442C", "#7A4A26", "#F2C14E"];
  for (let i = 0; i < 60; i++){
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.width = 6 + Math.random() * 6 + "px";
    piece.style.height = 10 + Math.random() * 8 + "px";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = (Math.random() * 0.6) + "s";
    piece.style.animationDuration = (1.8 + Math.random() * 1.4) + "s";
    field.appendChild(piece);
  }
  setTimeout(() => { field.innerHTML = ""; }, 3200);
}

// ============================================
// LOCATION HANDLING
// ============================================
function requestLocationAndFindVadaPav(){
  if (!navigator.geolocation){
    startLoadingSequence();
    return;
  }
  navigator.geolocation.getCurrentPosition(
    () => { startLoadingSequence(); },
    () => { openModal("deniedModal"); },
    { timeout: 6000 }
  );
}

// ============================================
// MODALS
// ============================================
function openModal(id){
  document.getElementById(id).classList.add("is-open");
}
function closeModal(id){
  document.getElementById(id).classList.remove("is-open");
}

// ============================================
// EVENT WIRING
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  spawnCrumbs();

  document.getElementById("findBtn").addEventListener("click", requestLocationAndFindVadaPav);

  document.getElementById("goBtn").addEventListener("click", () => {
    window.open(MAPS_URL, "_blank");
  });

  document.getElementById("anotherJokeBtn").addEventListener("click", (e) => {
    const jokes = JOKES;
    const joke = jokes[Math.floor(Math.random() * jokes.length)];
    e.target.textContent = joke.replace(/…$/, "") + " →";
    setTimeout(() => {
      e.target.textContent = "Tell me another joke →";
    }, 2200);
  });

  document.getElementById("modalProceedBtn").addEventListener("click", () => {
    closeModal("deniedModal");
    startLoadingSequence();
  });

  // carb meter easter egg
  document.getElementById("meterBtn").addEventListener("click", () => {
    openModal("meterModal");
    const reading = METER_READINGS[Math.floor(Math.random() * METER_READINGS.length)];
    const fill = document.getElementById("meterFill");
    const label = document.getElementById("meterLabel");
    fill.style.width = "0%";
    label.textContent = "Reading…";
    requestAnimationFrame(() => {
      setTimeout(() => {
        fill.style.width = reading.pct + "%";
        label.textContent = reading.label;
      }, 150);
    });
  });
  document.getElementById("meterCloseBtn").addEventListener("click", () => closeModal("meterModal"));

  // mascot click = tiny easter egg wiggle + joke toast via title
  let mascotClicks = 0;
  document.getElementById("mascot").addEventListener("click", () => {
    mascotClicks++;
    if (mascotClicks === 5){
      document.getElementById("mascot").textContent = "🍟";
      setTimeout(() => {
        document.getElementById("mascot").textContent = "🥔";
        mascotClicks = 0;
      }, 1200);
    }
  });

  // hidden keyboard shortcut: press "V" anywhere on home screen to trigger search
  document.addEventListener("keydown", (e) => {
    if ((e.key === "v" || e.key === "V") && document.getElementById("screen-home").classList.contains("is-active")){
      requestLocationAndFindVadaPav();
    }
    if (e.key === "Escape"){
      closeModal("deniedModal");
      closeModal("meterModal");
    }
  });

  // close modals on backdrop click
  document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
  });
});

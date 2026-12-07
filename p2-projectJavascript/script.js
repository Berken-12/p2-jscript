// Get the current year
let currentYear = new Date().getFullYear();

// Name variable
let myName = "Jouw Naam";

// Calculation 1: chips eaten while coding
let workDays = 15;
let chipsPerDay = 0.6;
let totalChips = Math.round(workDays * chipsPerDay);

// Calculation 2: basketball shots practiced
let trainingSessions = 8;
let shotsPerSession = 45;
let totalShots = trainingSessions * shotsPerSession;

// Put text in the footer
let footerText = document.getElementById("footer-text");
footerText.innerHTML =
  "© " +
  currentYear +
  " " +
  myName +
  " · Gebouwd met " +
  totalChips +
  " zakken chips en " +
  totalShots +
  " basketbalworpen.";
// Calculate estimated reading time at 200 words per minute and round up
let wordCount = 345;
let readingTime = Math.ceil(wordCount / 200);

let readingTimeElement = document.getElementById("reading-time");
if (readingTimeElement) {
    readingTimeElement.innerHTML = readingTime + " min lezen";
}
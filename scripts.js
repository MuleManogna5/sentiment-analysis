function analyzeSentiment(event) {
  event.preventDefault();

  const text = document.getElementById("content").value.toLowerCase().trim();
  const resultEl = document.getElementById("result");

  if (!text) {
    resultEl.innerText = "Please enter some text!";
    return;
  }

  // Simple dictionaries
  const positiveWords = ["good", "great", "excellent", "happy", "love", "nice", "awesome", "fantastic"];
  const negativeWords = ["bad", "sad", "terrible", "hate", "worst", "angry", "poor", "horrible"];

  let score = 0;
  positiveWords.forEach(word => {
    if (text.includes(word)) score++;
  });
  negativeWords.forEach(word => {
    if (text.includes(word)) score--;
  });

  // Base sentiment
  let sentiment = "Neutral 🙂";
  if (score > 0) sentiment = "Positive 😊";
  if (score < 0) sentiment = "Negative 😡";

  // Tone detection rules
  let tone = "Normal";
  if (text.includes("!")) tone = "Excited / Strong emotion 😤";
  if (text.includes("?")) tone = "Curious / Questioning 🤔";
  if (text.includes("...")) tone = "Calm / Thoughtful 😌";
  if (text.includes("angry") || text.includes("shout")) tone = "Angry 😡";

  // Final output
  resultEl.innerText = `${sentiment} | ${tone}`;
}

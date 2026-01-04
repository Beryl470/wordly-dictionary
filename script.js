const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("results");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const word = input.value.trim();

  results.innerHTML = "";

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    displayWord(data[0]);
  } catch (error) {
    results.innerHTML = `<p class="error">❌ Word not found. Please try another one.</p>`;
  }
});

function displayWord(data) {
  const word = data.word;
  const meaning = data.meanings[0];
  const definition = meaning.definitions[0].definition;
  const example = meaning.definitions[0].example || "No example available.";
  const audio = data.phonetics.find(p => p.audio)?.audio;

  results.innerHTML = `
    <h2 class="word-title">${word}</h2>
    <p class="part-of-speech">${meaning.partOfSpeech}</p>
    <p class="definition"><strong>Definition:</strong> ${definition}</p>
    <p><strong>Example:</strong> ${example}</p>
    ${audio ? `<audio controls src="${audio}"></audio>` : ""}
  `;
}

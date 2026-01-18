
const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const definition = document.getElementById("definition");
const audio = document.getElementById("audio");
const loading = document.getElementById("loading");


form.addEventListener("submit", function (event) {
  event.preventDefault(); // prevent page reload

  loading.style.display = "block";
  definition.textContent = "";
  audio.src = "";

  fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + input.value)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Word not found");
      }
      return response.json();
    })
    .then(function (data) {
      
      definition.textContent =
        data[0].meanings[0].definitions[0].definition;

      
      if (data[0].phonetics[0].audio) {
        audio.src = data[0].phonetics[0].audio;
      }
    })
    .catch(function (error) {
      definition.textContent = error.message;
    })
    .finally(function () {
      loading.style.display = "none";
    });
});

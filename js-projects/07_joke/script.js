document.addEventListener("DOMContentLoaded", () => {
  const jokeDisplay = document.getElementById("joke-display");
  const getJokeBtn = document.getElementById("get-joke-btn");
  const errorMessage = document.getElementById("error-message");

  getJokeBtn.addEventListener("click", async () => {
    try {
      const joke = await fetchJoke();
      displayJoke(joke);
    } catch (error) {
      showError();
    }
  });

  async function fetchJoke() {
    const url = "https://official-joke-api.appspot.com/random_joke";
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch joke");
    }

    const data = await response.json();
    return `${data.setup} — ${data.punchline}`;
  }
  

  function displayJoke(joke) {
    jokeDisplay.textContent = joke;
    errorMessage.style.display = "none";
  }

  function showError() {
    errorMessage.style.display = "block";
    jokeDisplay.textContent = "";
  }
});

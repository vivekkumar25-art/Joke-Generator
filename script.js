const input = document.getElementById("input");
const jokeEl = document.getElementById("joke");

async function getjoke() {

  let category = input.value || "Any"; 

  const url = `https://v2.jokeapi.dev/joke/${category}`;

  let response = await fetch(url);
  let data = await response.json();

  if (data.type === 'single') {
    jokeEl.textContent = data.joke;
  } else {
    jokeEl.textContent = data.setup + " ... " + data.delivery;
  }
}


// *************************************************
// 1. Use the fetch API to read json data from a file
// *************************************************

// fetch("./data/movies.json")

// .then(response => {
//     return response.json();
// })
// .then((movies) => {
//     console.log(movies);
// })

fetch("./data/movies.json")
  .then((response) => response.json())
  .then((movies) => {
    console.log(movies);
  });

// *************************************************
// 2. Use the fetch API to read text from a file
// *************************************************
fetch("./data/movies.txt")
  .then((response) => response.text())
  .then((movies) => {
    console.log(movies);
  });

// *************************************************
// 3. Use the fetch API to retrieve json data from an API endpoint
// *************************************************

$(document).ready(function () {
  const newJoke = () => {
    fetch("https://api.chucknorris.io/jokes/random")
      .then((response) => response.json())
      .then((joke) => {
        $(".joke-text").text(joke.value);
      });
  };
  $(".joke-btn").click(() => {
    newJoke();
  });
});

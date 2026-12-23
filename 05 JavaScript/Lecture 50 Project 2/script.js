// const API = `http://www.omdbapi.com/?apikey=ca1b90b2&t=avenger`
const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");

movieForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let query = movieInput.value.trim();
  if (!query) {
    return;
  }
  searchMovies(query);
});

async function searchMovies(movieName) {
  movieHub.innerHTML = "<p>Searching Movies....</p>";
  let response = await fetch(
    `http://www.omdbapi.com/?apikey=ca1b90b2&s=${encodeURIComponent(movieName)}`,
  );
  let data = await response.json();
  if (data.Response === "True") {
    displayMovie(data.Search);
  } else {
    movieHub.innerHTML = `<p>${data.Error}</p>`;
  }
}

function displayMovie(datas) {
  movieHub.innerHTML = "";
  datas.forEach((data) => {
    let div = document.createElement("div");
    div.dataset.id = data.imdbID;
    div.setAttribute("class", "movieCard");
    div.innerHTML = `
        <div>
          <img src=${data.Poster} alt="" />
        </div>

        <div>
          <p>Title : ${data.Title}</p>
          <p>Year : ${data.Year}</p>
          <p>Type : ${data.Type}</p>
        </div>
    `;
    movieHub.append(div);
  });
}

movieHub.addEventListener("click", (e) => {
    e.stopPropagation();
    let movieCard = e.target.closest(".movieCard");
    let imdbID = movieCard?.dataset.id;
    location.href = `movieDetails.html?id=${imdbID}`;
})

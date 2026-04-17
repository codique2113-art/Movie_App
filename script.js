const APIURL =
"https://api.themoviedb.org/3/discover/movie?api_key=04c35731a5ee918f014970082a0088b1";

const IMGPATH =
"https://image.tmdb.org/t/p/w1280";

const SEARCHAPI =
"https://api.themoviedb.org/3/search/movie?api_key=04c35731a5ee918f014970082a0088b1&query=";


const main =
document.getElementById("content");

const form =
document.getElementById("form");

const search =
document.getElementById("search");


// Popup Elements

const popup =
document.getElementById("popup");

const popupText =
document.getElementById("popup-text");

const bookBtn =
document.getElementById("book-btn");

const cancelBtn =
document.getElementById("cancel-btn");


// Load Movies Initially

getMovies(APIURL);


// Fetch Movies

async function getMovies(url) {

const resp =
await fetch(url);

const respData =
await resp.json();

showMovies(respData.results);

}


// Show Movies

function showMovies(movies) {

main.innerHTML = "";

movies.forEach((movie) => {

const {
poster_path,
title,
vote_average,
overview
} = movie;


const movieEl =
document.createElement("div");

movieEl.classList.add("movie");


movieEl.innerHTML = `

<img src="${IMGPATH + poster_path}" alt="${title}" />

<div class="movie-info">

<h3>${title}</h3>

<span class="${getClassByRate(vote_average)}">

${vote_average}

</span>

</div>



`;


// Click Movie → Show Popup

movieEl.addEventListener("click", () => {

popup.style.display = "flex";

popupText.innerText =
"Do you want to book:\n" + title + "?";

});

main.appendChild(movieEl);

});

}


// Rating Colors

function getClassByRate(vote) {

if (vote >= 8) {

return "green";

}

else if (vote >= 5) {

return "orange";

}

else {

return "red";

}

}


// Search Movies

form.addEventListener("submit", (e) => {

e.preventDefault();

const searchTerm =
search.value.trim();

if (searchTerm) {

getMovies(SEARCHAPI + searchTerm);

search.value = "";

}

});


// Book Button

bookBtn.addEventListener("click", () => {

alert("🎟️ Movie Booked Successfully!");

popup.style.display = "none";

});


// Cancel Button

cancelBtn.addEventListener("click", () => {

alert("❌ Booking Cancelled");

popup.style.display = "none";

});
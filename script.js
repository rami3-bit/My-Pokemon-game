
const searchBtn = document.getElementById("search-btn")
const playerOne = document.getElementById("pokemon-player-one")
const playerTwo = document.getElementById("pokemon-player-two")

searchBtn.addEventListener("click", () =>  {
const SearchInput = document.getElementById("search-input").value.toLowerCase();

fetch(`https://pokeapi.co/api/v2/pokemon/${SearchInput}`)
	.then(response => response.json())
	.then(data => {
		console.log(data)
		if (SearchInput) {
			document.getElementById("pokemon-player-one").innerHTML = `
			<h2>${data.name}</h2>
			<img class="sprites-img" src="${data.sprites.front_default}" alt="Back sprite">
			<img class="sprites-img" src="${data.sprites.back_default}" alt="Back sprite">
			`
		}
	})
})


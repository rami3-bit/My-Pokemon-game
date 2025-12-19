const searchPokemon = document.getElementById("search")

searchPokemon.addEventListener("click", function() {

fetch(`https://pokeapi.co/api/v2/pokemon/${searchPokemon}`)
	.then(response => response.json())
	.then(data => {
		const searchPokemon = document.getElementById("search").value.toLowerCase();
		 console.log(searchPokemon)
	})

})
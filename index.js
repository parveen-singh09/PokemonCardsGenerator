const generateBtn = document.getElementById('generateBtn');
const typeSelect = document.getElementById('typeSelect');
const pokemonCount = document.getElementById('pokemonCount');
const footer = document.getElementById('footer');

generateBtn.addEventListener('click', async () => {
    const type = typeSelect.value;
    const count = pokemonCount.value;
    
    footer.innerHTML = "Generating...";

    try {
        let url = `https://pokeapi.co/api/v2/pokemon?limit=${count}`;
        
        if (type !== 'all') {
            url = `https://pokeapi.co/api/v2/type/${type}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        
        const pokemonList = type === 'all' ? data.results : data.pokemon.slice(0, count).map(p => p.pokemon);

        footer.innerHTML = ""; 

        for (let p of pokemonList) {
            const res = await fetch(p.url);
            const pokeData = await res.json();
            createCard(pokeData);
        }
    } catch (error) {
        console.error("Error fetching data:", error);
        footer.innerHTML = "Failed to load Pokemons.";
    }
});

function createCard(pokeData) {
    const card = document.createElement('div');
    card.className = 'pokemon-card';
    
    const imageUrl = pokeData.sprites.other['official-artwork'].front_default;
    
    card.innerHTML = `
        <img src="${imageUrl}" alt="${pokeData.name}">
        <h3>${pokeData.name.toUpperCase()}</h3>
        <p>Type: ${pokeData.types.map(t => t.type.name).join(', ')}</p>
    `;
    
    footer.appendChild(card);
}
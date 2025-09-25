
async function getData() {

    const button = document.getElementById('button');
    const typeSpan = document.getElementById('typeSpan');
    const outputImg = document.getElementById('outputImg');
    const imgElement = document.getElementById('outputImg');
    const errorFound = document.getElementById('errorFound');

    button.addEventListener('click', async () => {
        const pokemonName = document.getElementById('pokemonName').value.toLowerCase();
        const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

        outputImg.style.display = "none"

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response Status: ${response.status}`);
            }

            const data = await response.json();

            if (data.sprites && data.sprites.front_default) {

                imgElement.src = data.sprites.front_default;
                imgElement.style.display = 'block';
                errorFound.style.display = 'none'

                typeSpan.textContent = data.types[0].type.name;

            } else  {

                imgElement.style.display = 'none';
                errorFound.textContent = 'Not found!';
                errorFound.style.display = 'block';
                
            }


        } catch (error) {
            console.error(error);

            typeSpan.textContent = ' ';
            errorFound.style.display = 'block'
            errorFound.textContent = 'Not found!';
        }
    });

}

getData();
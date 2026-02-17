const random = () => {
    let randomNum = Math.round(Math.random() * 150);
    if (randomNum === 0) {
        randomNum = 1;
    };
    return randomNum;
}

export const getRandomPoke = async () => {
    const randomNum = random();
    let pokeObj = {
        types: []
    };
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomNum}`)
        if (!response.ok) {
            throw Error(`Fetch failed. ${response.status}`);
        }

        const data = await response.json();

        console.log(data)
        console.log(pokeObj)

        pokeObj.name = data.name;

        data.types.forEach((obj) => {
            pokeObj.types.push(` ${obj.type.name}`);
        })

        pokeObj.sprite = data.sprites.back_default;

        console.log(pokeObj);

        return { data: pokeObj, error: null };


    } catch (error) {
        console.log(`Error: ${error.message}`)
        return { data: null, error: error }
    }
}

export const postDiscoverPokemon = async (formData) => {
    try {
        const response = await fetch('https://formspree.io/f/mvzbrrvy', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(formData)
        })

        if (!response.ok) {
            throw new Error('Failed to send data');
        }

        const responseData = response.json();
        console.log(responseData)

        return { data: responseData, error: null };
    } catch (error) {
        return { data: null, error: error };
    }
}


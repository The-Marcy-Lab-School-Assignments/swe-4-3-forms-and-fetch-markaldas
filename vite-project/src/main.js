import { getRandomPoke, postDiscoverPokemon } from "./fetch-helpers";
import { renderPokemon } from "./dom-helpers";
import { renderError, renderSuccess } from "./dom-helpers";

const getAndRenderPokemon = async () => {
    const response = await getRandomPoke();
    if (response.data === null) {
        renderError(`Failed to load pokemon ${response.error}`);
    } else {
        renderSuccess(`${response.data.name} was found!`);
        renderPokemon(response.data);
    }
};

getAndRenderPokemon();

const button = document.querySelector('#discover-button');
const contactForm = document.querySelector('#formButton');

button.addEventListener('click', (event) => {
    getAndRenderPokemon()
})

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    const formValues = Object.fromEntries(formData);

    console.log(formValues);

    const isFavorite = contactForm.elements.favorite.checked;

    formValues.favorite = isFavorite;

    postDiscoverPokemon(formValues).then((data) => {
        if (data.error === error) {
            renderError(`Error unable to capture Pokemon. Please try again later.`)
        } else {
            renderSuccess(`${formValues.name} has been captured!`)
            contactForm.reset();
        }
    })

})



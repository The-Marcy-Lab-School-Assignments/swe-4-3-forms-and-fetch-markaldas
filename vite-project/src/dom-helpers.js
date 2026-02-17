import { getRandomPoke } from "./fetch-helpers";

export const renderPokemon = (pokeObj) => {
    const ul = document.querySelector('#discovered-list')
    const li = document.createElement('li');
    const img = document.createElement('img');
    const h3 = document.createElement('h3');
    const p = document.createElement('p');

    img.src = pokeObj.sprite;
    img.alt = 'pokemon img';
    h3.textContent = pokeObj.name;
    p.textContent = pokeObj.types;

    li.append(img, h3, p);
    ul.append(li);
}

export const renderError = (msg) => {
    const successMsg = document.querySelector('#success')
    successMsg.textContent = '';

    const errorMsg = document.querySelector('#error');
    errorMsg.textContent = msg;
}

export const renderSuccess = (msg) => {
    const successMsg = document.querySelector('#success')
    successMsg.textContent = msg;
}
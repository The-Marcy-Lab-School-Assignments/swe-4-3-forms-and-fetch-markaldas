# Short Response Questions

## Question 1: Promise Chaining

The following code logs `undefined` in the second `.then()`. Identify the bug and fix it.

```js
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    const readingPromise = response.json();

  })
  .then((data) => {
    console.log(data); // undefined!
  })
  .catch((error) => console.error(error.message));
```

**Your Answer:**
The bug is that we are not returning `readingPromise` that is holding `response.json()`  so the first `.then()` is not returning a promise that a the second `.then()` can use. To fix this just `return readingPromise`.

## Question 2: Development Servers and CORS

A student opens their `index.html` file directly in the browser (using the `file://` protocol). Their `<script type="module">` tag and `fetch()` call both fail. Explain why, and what they should do instead.

**Your Answer:**
They both fail because the `file://` directory does not follow CORS which only loads resources from the same origin. `file://` is treated as a different origin than the js file so `<script type="module">` and `fetch()` both fail. They should use `http://` instead which host all the files to the same origin so it follows the CORS rules. 

## Question 3: The `fetch` Response Object

When we use `fetch()`, why do we check `response.ok` before reading the response body? What kinds of errors does this catch that `.catch()` alone would miss if we skipped this step as shown in the code below:

```js
const response = await fetch(url);
const data = await response.json();
```

**Your Answer:**
We check the `response.ok` before reading the response body because the `fetch()` will only rejects a promise on network level failures. This means that it will not catch the HTTP errors. The `response.ok` will check if `response.ok` is false and throw an error if it is and handle all the HTTP errors. Thats why we also need to use it before reading the response body.


## Question 4: Async/Await Conversion

Rewrite the following `.then()`-based code using `async`/`await` with `try`/`catch`:

```js
const getJoke = () => {
  return fetch('https://v2.jokeapi.dev/joke/Programming?type=twopart')
    .then((response) => {
      if (!response.ok) throw Error(`Fetch failed. ${response.status}`);
      return response.json();
    })
    .then((data) => {
      return { data, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};
```

**Your Answer:**
```js
const getJoke = async () => {
  try{
    const response = await fetch('https://v2.jokeapi.dev/joke/Programming?type=twopart');
    if(!response.ok) {
      throw Error(`Fetch failed . ${response.status} ${response.statusText}`);
    }
    const data = await response.json();

    return {data: data, error: null};
  } catch (error) {
    return {data: null, error: error};
  }
}

```



## Question 5: `event.preventDefault()` and Form Handling

A student writes a form handler but the data never displays. Their code:

```js
form.addEventListener('submit', (event) => {
  const name = form.elements.name.value;
  document.querySelector('#output').textContent = name;
});
```

What is wrong? What happens when they click submit, and how do they fix it?

**Your Answer:**
What is wrong is they are not using `event.preventDefault()` so when they click submit the page reloads or redirects to where ever the action attribute links to. So the data displays for a split second before being reloaded or redirected. To fix this you just add the `event.preventDefault()` all the way to the top of the event listener.



## Question 6: Putting It All Together

The steps below describe how to build a form that fetches Pokemon data from `https://pokeapi.co/api/v2/pokemon/{name}` based on the name entered in the form and displays the pokemon's data on the page. The steps are listed in a **random order**. Rearrange them into the correct sequence.

<!-- - A. Parse the response body with `await response.json()` -->
<!-- - B. Call `event.preventDefault()` to stop the page from reloading -->
<!-- - C. Check `response.ok` and throw an error if the response failed -->
<!-- - D. Update the DOM with the Pokemon's data -->
<!-- - E. Add a `'submit'` event listener to the form -->
<!-- - F. Handle errors in the `catch` block (display an error message) -->
<!-- - G. Extract the Pokemon name from the form input -->
<!-- - H. Send a GET request with `fetch()` using the Pokemon name in the URL -->
<!-- - I. Reset the form with `form.reset()` -->
<!-- - J. Create the HTML form with a name input and output elements for displaying results -->

**Your Answer:**

- J. Create the HTML form with a name input and output elements for displaying results
- E. Add a `'submit'` event listener to the form
- B. Call `event.preventDefault()` to stop the page from reloading
- G. Extract the Pokemon name from the form input
- H. Send a GET request with `fetch()` using the Pokemon name in the URL
- C. Check `response.ok` and throw an error if the response failed
- A. Parse the response body with `await response.json()`
- D. Update the DOM with the Pokemon's data
- I. Reset the form with `form.reset()`
- F. Handle errors in the `catch` block (display an error message)



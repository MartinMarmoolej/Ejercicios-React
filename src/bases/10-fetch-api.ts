import type { GiphyRandomResponse, Gif } from "../data/giphy.response";

export const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

const myRequest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
)

const createImageInsideDOM = (url : string ) => {
     const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);

}

myRequest
.then( (response)  => response.json())
.then(({data}: GiphyRandomResponse) => {

    const imageURL = data.images.original.url;
    createImageInsideDOM(imageURL);
   
})
.catch( (err) => {
    console.log(err)
})
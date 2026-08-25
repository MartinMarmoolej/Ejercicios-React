export const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;

const myRequest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
)

myRequest.then( (response)  => response.json())
.then((data) => {
    const imageURL = data.data.images.original.url;
    console.log(imageURL);

    const imgElement = document.createElement('img');
    imgElement.src = imageURL;

    document.body.append(imgElement);
})
.catch( (err) => {
    console.log(err)
})
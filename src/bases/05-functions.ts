function greet (name:string) : string {
return `Hola ${name}`
}


const greet2 = (name:string) => `Hola ${name}`;
//forma simplificada de la funcion de flecha quitamos el string, return y los {}

const message = greet('Gon');
const message2 = greet2('Killua')

console.log(message, message2);

interface User {
    uid: string;
    username: string;
}

function getUser(): User {
    return{
        uid: 'ABC-123',
        username: 'El_Papi23'
    }
}

const getUser2 = () => ({
        uid: '1',
        username: 'MM2',
    });

//aqui para simplificar la funcion se quito el return, los corchetes se cambiaron por parentesis.

const user = getUser()
const user2 = getUser2()
console.log(user, user2);




const myNumerbs: number [] = [1,2,3,4,5];

// myNumerbs.forEach( function (value)  {
//     console.log({value});
// });


// myNumerbs.forEach( (value) => {
// console.log({value})                          //funcion de flecha
// }); 


myNumerbs.forEach(console.log);

const myArray:number [] = [1,2,3,4,5,6]; 
//al poner ":number[]" le estamos diciendo que solo acepte numeros
// con (number | string) le estamos diciendo que acepte numeros y strings


const myArray2 = [...myArray];


myArray2.push(7)
// myArray2.push('Hola mundo')

// myArrays.push(10);
// myArrays.push(11);


console.log({myArrays: myArray, myArrays2: myArray2});

// for (const myNumber of myArrays){
//     console.log(myNumber + 10)
// }
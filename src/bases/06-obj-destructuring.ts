const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman'
};

const { name : ironamnName, age, key} = person; 
//al poner una const con corchetes destructuramos y nos ahorramos linea ya que regres el mismo resultado
// que las 3 lineas de abajo

// const name  = person.name;
// const age = person.age;
// const key = person.key;

console.log(ironamnName,age,key)

interface Hero {
    name: string;
    age : number;
    key : string;
    rank?: string;  //el signo de interrogacion lo hace opcional 
}

const useContext = ({key, name, age, rank = 'sin rango'}: Hero) => {

    return {
        keyName:key,
        user:{
            name,
            age,
        },
        rank: rank,
    };
};

const {rank, keyName, user}  = useContext(person);

const {name} = user;

console.log({rank, keyName, name});


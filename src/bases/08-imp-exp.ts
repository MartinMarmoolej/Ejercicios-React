import { heroes, type Hero, Owner } from "../data/heroes.data"


const getHeroById = (id : number) : Hero | undefined => {

    const hero = heroes.find((hero) => {
        return hero.id === id;
    });

    // if( !hero ){
    //     throw new Error(`No existe un heroe con el id ${id}`)
        
    // }
    return hero;
}

// console.log(getHeroById(1));

//Tarea

 export const getHeroesByOwner = (owner : Owner)  => {

    const heroByOwner = heroes.filter((hero) => {
        return hero.owner === owner;
    })
    return heroByOwner;
 }

//  console.log(getHeroesByOwner(Owner.Marvel))
 

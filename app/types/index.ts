interface ICharacter {
    actor: string
    alive: boolean
    alternate_actors: string[]
    alternate_names: string[]
    ancestry: string
    dateOfBirth: string
    eyeColour: string
    gender: string
    hairColour: string
    hogwartsStaff: boolean
    hogwartsStudent: boolean
    house: string
    id: string
    image: string
    name: string
    patronus: string
    species: string
    wand: {
        core: string
        lenght: number
        wood: string
    }
    wizard: boolean
    yearOfBirth: number
}

interface ISpell {
    id: string
    name: string
    description: string
}
/* ESERCIZIO 1 - CLASS */

class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.age = _age;
    this.location = _location;
  }
  compareAge(user) {
    if (this.age > user.age) {
      return `${this.firstName} ${this.lastName} is older then ${user.firstName} ${user.lastName} by ${this.age - user.age} years.`;
    } else if (this.age === user.age) {
      return `${this.firstName} ${this.lastName} and ${user.firstName} ${user.lastName} have the same age `;
    } else {
      return `${user.firstName} ${user.lastName} is older then ${this.firstName} ${this.lastName} by ${user.age - this.age} years.`;
    }
  }
}

const user1 = new User("Luke", "Skywalker", 42, "Tatooine");
const user2 = new User("Chewbacca", "Wookie", 51, "Planet");

console.log(user2.compareAge(user1));

/* ESERCIZIO 2  */

class PetsData {
  constructor(_fullName, _petName, _petSpecies, _petBreed) {
    this.fullName = _fullName;
    this.petName = _petName;
    this.petSpecies = _petSpecies;
    this.petBreed = _petBreed;
  }
}
const listOfAnimals = [];
const form = document.getElementById("pet-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const ownerNameInput = document.getElementById("fullName");
  const petNameInput = document.getElementById("petName");
  const petSpeciesInput = document.getElementById("petSpecies");
  const petBreedInput = document.getElementById("petBreed");

  const animal1 = new PetsData(ownerNameInput.value, petNameInput.value, petSpeciesInput.value, petBreedInput.value);

  listOfAnimals.push(animal1);
  console.log(listOfAnimals);
});

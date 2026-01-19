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

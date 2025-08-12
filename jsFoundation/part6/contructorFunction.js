function Person(name,age) {
  this.name = name,
  this.age = age
};

 

function Car(make,model) {
  this.make = make,
  this.model = model
}

let myCar = new Car("RANGE ROVER","Evoque");
// console.log(myCar);

let myNewCar = new Car("TATA","SAFARI-BLACK EDITION");
// console.log(myNewCar);

function Tea(type) {
  this.type = type,
  this.describe = function() {
    return `this is a cup of ${this.type}`;
  };
}

let lemonTea = new Tea("lemon tea");
console.log(lemonTea.describe());


function Animal(species){
  this.species = species

}
Animal.prototype.sound = function(){
  return `${this.species} makes a sound`
}

let dog = new Animal("Dog")
console.log(dog.sound());

let cat = new Animal("Cat");
console.log(cat.sound());


function Drink(name) {
  // if(!new.target){
  //   throw new Error("THIS IS A ERROR");
  // }
  this.name = name
  
}
let tea = new Drink("tea");
let coffee= new Drink("coffee")
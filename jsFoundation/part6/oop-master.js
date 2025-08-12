let car = {
  make:"Toyota",
  model:"Camry",
  year:2020,
  start: function () {
    return `${this.make} car got started in ${this.year}`;
    
  },
};

// console.log(car.start());

function Person(name,age){
  this.name = name,
  this.age = age
};

let john = new Person("John Doe",20);
// console.log(john.name);


function Animal(type){
  this.type = type
}

Animal.prototype.speak = function(){
  return `${this.type} makes a sound`
}

Array.prototype.hitesh = function(){
  return `Custom Method ${this}`
}

let myArray = [1,2,3]
// console.log(myArray.hitesh());

let myNewArray = [1,2,3,4,5,6]
// console.log(myNewArray.hitesh());

// ......................  INHERITANCE  ......................

class Vehicle{
    constructor(make,model){
        this.make = make
        this.model = model
    }

    start(){
      return `${this.model} is a car form ${this.make}`;
    }
}


class Car extends Vehicle {
  drive(){
    return `${this.make} :THIS IS AN INHERITANCE EXAMPLE`;
  }
}

myCar = new Car("Toyota","Fortuner");
// console.log(myCar.drive());
// console.log(myCar.start());

let vehOne = new Vehicle("toyota","corolla");
// console.log(vehOne.make);

//.................  Encapsulation  ........................

class BankAccount{
  #balance = 0;

  deposit(amount){
    this.#balance += amount;
    return this.#balance;

  }
  getBalance(){
    return `$ ${this.#balance}`
  }
}

let account = new BankAccount();
// console.log(account.deposit(10000));
// console.log(account.deposit(20000));
// console.log(account.getBalance());

// .................   ABSTRACTION  .......................

class CoffeeMachine{
  start(){
    //call db
    //filter value
    return `Starting the machine.................`;
  }

  brewCoffee(){
    //complex calaculation
    return `Brewing Coffee.....................`;
  }

  pressStartButton(){
    let message1 = this.start()
    let message2 =this.brewCoffee()
    return `${message1} + ${message2}`;
  }
}

let myMachine = new CoffeeMachine();
// console.log(myMachine.start());
// console.log(myMachine.brewCoffee());

// console.log(myMachine.pressStartButton());



// ..................  POLYMORPHISM  ..........................

class Bird{
  fly(){
      return `Flying..............`
  }
}

class Penguin extends Bird{
  fly(){
    return `Penguin can't fly`
  }
}

let bird = new Bird();
let penguin = new Penguin();

// console.log(bird.fly());
// console.log(penguin.fly());


// ................  static method .......................

class Calculator{
  static add(a,b){
    return a + b
  }
}

// let miniCalc = new Calculator();
// console.log(miniCalc.add(2.3));


// console.log(Calculator.add(2,3));


// ...............   GETTERS AND SETTERS  ....................

class Employee{
  #salary;
  
  constructor(name,salary){
    if (salary < 0) {
      throw new Error("SALARY CANNOT BE IN NEGGATIVE");
    }
    this.name = name
    this.#salary = salary
  }

  get salary(){
    return ` you are not allowed to see salary`
  }

  set salary(value){
      if( value < 0){
        console.error("INVALID SALARY")
      }else{
        this._salary = value;
      }
  }
}

let emp = new Employee("Alice",500000);
console.log(emp.salary);
emp.salary = 6000000

function Person(name){
  this.name = name;
}

Person.prototype.greet = function(){
  console.log(`hello my name is ${this.name}`);

  
}

let hitesh = new Person("huzaifa");
hitesh.greet();


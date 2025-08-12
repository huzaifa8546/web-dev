//Number

let balance = 120;
let anotherBalance = new Number(120);
/*console.log(balance);
console.log(anotherBalance);
console.log(typeof balance);
*/
// console.log(typeof balance);
// console.log(typeof anotherBalance);

//boolean

let isActive = true;
let isReallyActive = new Boolean(true);

// null and undefined

let firstname = null;
let lastname = undefined;
// console.log(firstname);
// console.log(lastname);

//string

let myString = "hello"
let myStringOne = 'Hola Amigo kaise ho theek ho'
let username = 'huzaifa'

let greetMessage = `kem cho ${username} maja ma `;
let demo1 = `Value is ${2 *2}`;
console.log(demo1);

let oldMessage = myString + " nai maja ma yrr"
console.log(oldMessage);
console.log(greetMessage);
console.log(myStringOne);

//Symbol

let sm1 = Symbol("hitesh")
let sm2 = Symbol("hitesh")

console.log(sm1 == sm2);
let computer = { cpu: 12 };
let lenovo = {
  screen: "HD",
  __proto__: computer,
};
let tomHardware = {};

// console.log(`LENEVO`, lenovo.__proto__);


let genericCar = {tyres:4};
let tesla = {
  driver :"AI"
};

Object.setPrototypeOf(tesla,genericCar);
console.log(`tesla`,Object.getPrototypeOf(tesla));
console.log(`tesla`, tesla.hasOwnProperty("tyres"));


// object --> key-value pair
const user = {
    name: "Rabbi",
    age: 22,
    address: "Chattogram, Bangladesh"
};

// console.log(user.name); // dot notation
// console.log(user["name"]); // bracket notation

delete user.address; // remove a property // { name: 'Rabbi', age: 22 }
user.address = "Sylhet, Bangladesh"; // add new property // { name: 'Rabbi', age: 22, address: 'Sylhet, Bangladesh' }
user.age = 25; // modify property value // { name: 'Rabbi', age: 25, address: 'Sylhet, Bangladesh' }
user.address = { city: "Sylhet", country: "Bangladesh" }; // modify value to different type
// { name: 'Rabbi', age: 25, address: { city: 'Sylhet', country: 'Bangladesh' } }

delete user.address;

/* Object Prototype */
console.log(Object.keys(user)); // gives key names in array // [ 'name', 'age' ]
console.log(Object.values(user)); // gives valus in array // [ 'Rabbi', 25 ]
console.log(Object.entries(user)); // gives key-values pair in array or arrays (2D Array / tupple) // [ [ 'name', 'Rabbi' ], [ 'age', 25 ] ]
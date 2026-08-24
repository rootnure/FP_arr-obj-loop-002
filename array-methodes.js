const channels = ["BTV", "Channel I", "Jamuna TV"];

/* push --> add new element at the end */
channels.push("SATV"); // [ 'BTV', 'Channel I', 'Jamuna TV', 'SATV' ]
channels.push("Channel 1"); // [ 'BTV', 'Channel I', 'Jamuna TV', 'SATV', 'Channel 1' ]

/* pop --> remove last element */
channels.pop(); // [ 'BTV', 'Channel I', 'Jamuna TV', 'SATV' ]

/* unshift --> add new element at first */
channels.unshift("BTV Sangsad"); // [ 'BTV Sangsad', 'BTV', 'Channel I', 'Jamuna TV', 'SATV' ]
channels.unshift("RTV"); // [ 'RTV', 'BTV Sangsad', 'BTV', 'Channel I', 'Jamuna TV', 'SATV' ]

/* shift --> remove first element */
channels.shift(); // [ 'BTV Sangsad', 'BTV', 'Channel I', 'Jamuna TV', 'SATV' ]

/* splice --> delete one/more from an array after an index value and/or add new element in middle and/or replace a value in middle */
channels.splice(1, 2); // delete index 1 to next 2 indexes // [ 'BTV Sangsad', 'Jamuna TV', 'SATV' ]
channels.splice(0, 0, "BTV"); // insert in middle (index 0) // [ 'BTV', 'BTV Sangsad', 'Jamuna TV', 'SATV' ]
channels.splice(1, 1, "BTV World"); // replace index 1 value with another value // [ 'BTV', 'BTV World', 'Jamuna TV', 'SATV' ]
channels.splice(2, 0, "RTV", "Somoy TV"); // multiple insert without delete // [ 'BTV', 'BTV World', 'RTV', 'Somoy TV', 'Jamuna TV', 'SATV' ]

// console.log(channels);

/* slice --> take part of an array*/
let newChannels = [];
// newChannels = channels.slice(2, 5); // start index to end endex // [ 'RTV', 'Somoy TV', 'Jamuna TV' ]
newChannels = channels.slice(-2); // indexes from last // [ 'SATV' ]

console.log(newChannels);
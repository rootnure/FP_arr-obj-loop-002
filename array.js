// array
const channels = ["BTV", "BTV World", "BTV Sangsad", "ATN Bangla", "Channel I", "Jamuna TV", "Somoy TV", "Channel 9", "SATV"];

/* array value access using index */
// console.log(channels[3]);

/* access outside of range */
// console.log(channels[0], channels[40]); // BTV undefined

/* includes */
// console.log(channels.includes("SATV")); // true
// console.log(channels.includes("Bijoy TV")); // false

/* indexOf */
// console.log(channels.indexOf("SATV")); // 8
// console.log(channels.indexOf("Bijoy TV")); // -1

const trpValues = [70, 73, 67, 81, 88, 95, 61, 65, 76];

console.log(channels[5], trpValues[5]);
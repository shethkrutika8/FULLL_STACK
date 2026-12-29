// //  premitive data types in the java script

// nn bb ss u

// 1. NULL
// 2. NUMBER
// 3. STRING
// 4. SYMBOL
// 5. BYTE
// 6. BOOLEAN
// 7. UNDEFINED

let a = null;
let b = 345;
let c = true; // it can also be false
let d = BigInt("567")
let e = "Harry";
let f = Symbol("I am a nice symbol")
let g = undefined
console.log(a, b, c, d, e, f, g)
console.log(typeof d)

//objective in the javascript is the nonpremitive
const item = {
    "Harry": true,
    "Subh" : false,
    "Akruti" : 68,
    "Milan" : undefined
}
console.log(item["subh"])

let sudentname = "Rahul";
let studentAge = 21;
let passed = true;

console.log(typeof studentname);
console.log(typeof studentAge);
console.log(typeof passed);

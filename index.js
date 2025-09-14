console.log('Hello Js Seperate');
console.log("string");
console.log(34);

let a=7;
console.log(a);

let b="uhkcs";
console.log(b);

let c= true; //inside scope
console.log(c);

var d="783"; //global
console.log(d);

// redeclaration not possible in let
// let a=7;
// console.log(a);

//redeclaration & reaasignment  is possible in var
var d="783";
console.log(d);

var d=4;
console.log(d);

d=89;
console.log(d);

const e=14;
//reassignment & redeclaration to a const not possible
//e=2;



//reassignment is possible in let
a='65';
console.log(a);

//undefined 
let f;
console.log(f);

let g=null;
console.log(g);

console.log(3>=3);

//eqality

//loose eqaulity
//see only value to be true


//strict eqaulity
//see only value and data both to be true

let num=1;  //number with value=1
let str= '1';  //string with value=1

console.log(num==str); //true
console.log(num===str); //false

console.log(true && false); //false  logical and
console.log(true & false); //0 

//bitwise and , or  &, |

console.log(2&3); //2
console.log(2|3); //3

//operator precedence --> bracket strategy





//object
let rect = {
    //properties
    length:3,
    breadth:5,

    //method
    draw: function() {
        console.log('drawing rectangle');
    }
};



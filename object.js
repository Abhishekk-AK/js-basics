console.log(`
    
    

    
    `);

console.log("Object Starts");

console.log(`
    
    
    `);
//object

let rect = {
    //properties

    length: 3,
    breadth: 5,

    //method
    draw: function() {
        console.log('rectangle');
    }
};



//factory function
function createRectangle(len, bdth) {
    
//    let rectangle = {
    return rectangle = {
        // length: len,
        // breadth: bdth,

        len,
        bdth,

        draw: function() {
            console.log('draw rectangle');
        },

        draw1() {
            console.log('draw1 rectangle');
        }
    };

//    return rectangle;
}

// rectangle.length;
// rectangle.breadth;
// rectangle.draw;
// rectangle.draw1();

let Obj1 = createRectangle(7,9);
let rectangle2 = createRectangle(7,9);
let rect3 = createRectangle(7,9);




//constructor function --> Pascal Notation
//construvtor function --> prop/methods--> Initialize/define
//no need to return

//this -> refers to current object

function Rectangle(len, bre) {
    
    // this.length= 1,
    // this.breadth= 5,

    this.length = len,
    this.breadth = bre,

    this.draw = function(){
        console.log('draw');
    }
}

//new creates the empty object of a constructor (rectangle here)
let obj4 = new Rectangle(4,5);

//dynamic nature of objects (addition and deletion of prop, method)
obj4.color = "yellow";
console.log(obj4);

delete obj4.color;
console.log(obj4);

//method creation is working
obj4.draw2 = function() {
    console.log('draw2');
}
console.log(obj4);

//method creation is not working
delete obj4.draw2();
console.log(obj4);

console.log(obj4);





let p=5;

//pass by value/primitive copy is creted
function inc(p) {
    p++;
    ++p;
}

inc(p);

console.log(p); //5


let q= {value: 5};

//pass by object/reference/function value is sappended at address
function incr(q) {
    q.value++;
}

incr(q);

console.log(q);



//object
let rectangles = {
    length: 5,
    breadth: 4,
    color: 4
}

//for-in loop to iterate
for( let key in rectangles)
{
    console.log(key);
    console.log(key, rectangles[key]);
}




//for-of loop --> only applied on ietrables (Array, maps ...)

//error as rectangles is object, not an iterable
// for( let key of rectangles)
// {
//     console.log(key);
// }

//for-of hack/trick to apply on object--> we made array of keys
for( let key of Object.keys(rectangles))
{
    console.log(key);
}

for( let key of Object.entries(rectangles))
{
    console.log(key);
}



//find out if a property is present or not in an object
if('color' in rectangles) {
    console.log('Present');
    console.log(5);
}
else {
    console.log('absent');
}





//Object cloning 3 methods

let src = {
    a:23,
    b:4,
    c:9,
}

//empty object
let dest = {};

//cloning by iteration
for(let key in src) {
    dest[key] = src[key];
}

console.log(dest);


let src2 = {value:2};

//cloning by assign
let dest1 = Object.assign(src);
let dest2 = Object.assign({}, src);
//let dest4 = Object.assign(src, src2);

console.log(dest1);
console.log(dest2);
//console.log(dest4);



//cloning by spread
let dest3 = {... src};

console.log(dest3);




//inbuilt objects

// Math
// String
// Template literal
// Date & Time


//math
console.log(Math.random());
console.log(Math.PI);
console.log(Math.round());
console.log(Math.round(3.45));
console.log(Math.fround(7.801));
console.log(Math.max(2,4,6,11,56));
console.log(Math.abs(-22));


//string primitive, object

let firstName = 'Abcd';
let lastName = new String;

console.log(typeof firstName);
console.log(typeof lastName);

console.log(firstName.indexOf('c'));
console.log(firstName.length);
console.log(firstName[2]);
console.log(firstName.startsWith('a'));
console.log(firstName.startsWith('A'));
console.log(firstName.endsWith('f'));
console.log(firstName.includes('en'));
console.log(firstName.toUpperCase());
console.log(firstName.toLowerCase());
console.log(firstName.toLocaleLowerCase());

console.log(firstName.replace('Ab', 'humm'));

let midName = '   ef gh ';

console.log(firstName.startsWith('')); //true
console.log(firstName.startsWith(' ')); //false
console.log(firstName.endsWith('')); //true
console.log(firstName.endsWith(' ')); //false
console.log(midName.trimStart());
console.log(midName.trimEnd());
console.log(midName.trimStart()); //trims both sides space

console.log(typeof firstName);

let message = 'This is my first message.';
console.log(message);

console.log(message.replace('first', 'second'));

console.log(message.split());
console.log(message.split(''));
console.log(message.split(' '));



//template literal
console.log(`This 
    is /                        
    my and ${firstName}'s 
    \\third
    message`);

console.log('"This" is it.');
//console.log(''This' is it.'); //syntax error
console.log('\'This\' is it.');

//console.log(""This" is it.") //syntax error
console.log("\"This\" is  it.");
console.log("'This' is \n it.");




//date and time
let date = new Date();
console.log(date);

let date2 = new Date(2003, 2, 23, 7);
console.log(date2);

let date3 = new Date();
date3.setFullYear(1887);    //setter

//date3.getFullYear(2002);  //getter
console.log(date3);



console.log("Object Ends")
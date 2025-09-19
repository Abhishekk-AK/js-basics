console.log(`
    
    
    
    
    `);

console.log("Function Starts");

console.log(`
    
    
    `);

//here calling function works everywhere in js
//hoisting--> moving all the function declaration to the top of file by JS Engine
run();

//function declaration
function run() {
    console.log('running');
};

run();


//stand(); error cannot access before initialization

//Named function assignment
let stand = function walk() {
    console.log("walking");
};

stand();
//walk(); walk is not defined, show error

let jump = stand;
jump();


//Anonymous function assignment
let stand2 = function() {
    console.log("walking 2");
};

stand2();

let jump2 = stand2;
jump2();


//dynamic nature 
let x='a';
x= 1;

console.log(x);

//works fine only when 2 values are passed
//works for first 2 when more than 2 values passed
//not works for less than 2 values    //NaN
function sum(a,b) {
    return a+b;
}

console.log(sum(2,7));


//dyanmic function, use of special object ARGUMENTS
//works for any no. of values
function sum2() {
    let total = 0;

    for(let value of arguments) {
        total = total + value;
    }

    return total;
}

console.log(sum2(2,4,6,9,8,6));


//default parameters
// if one parameter is given, after that all need to be given otherwise
//trick is to use undefined

// function interest(p,r=6,t) {
//     return p*r*t/100;
// }

// console.log(interest(100)); //Nan
// console.log(interest(100,4)); //Nan
// console.log(interest(100,4,5)) //20

// function interest(p,r=4,t) { //used with trick
function interest(p,r=4,t=3) {
    return p*r*t/100;
}

console.log(interest(100)); //18
// console.log(interest(100,undefined,4)); //16 trick
console.log(interest(100,4)); //12
console.log(interest(100,4,5)) //20


let person = {
    fName: 'Marco',
    lName: 'Pinto',
}

console.log(person);

//issue-> read only
function fullName() {
    return `${person.fName}      ${person.lName}`;
}

console.log(fullName());

//getter setter
//getter-> access properties
//setter-> change or mutate properties


//using the default values
let person1 = {
    fName: 'Adam',
    lName: 'Paul',

    get fullName() {
        return `${person1.fName} ${person1.lName}`; 
    },

    // set fullName(value) {
    //     let splited = value.split(' ');
    //     this.fName = splited[0];
    //     this.lName = splited[1];
    // }

}
console.log(person1.fullName);

//user input is get and then set
let person2 = {
    fName: 'Adam',
    lName: 'Paul',

    get fullName() {
        return `${person2.fName} ${person2.lName}`; 
    },

    set fullName(value) {
        let splited = value.split(' ');
        this.fName = splited[0];
        this.lName = splited[1];
    }

}
//person2.fullName = 'John Doe';  //works as well

console.log(person2.fullName = 'John Doe');





//error handling

try{
//    person2.fullName = 2;               //alert shown    
//    console.log(person2.fullName);

//    person2.fullName = 'gh';      
//    console.log(person2.fullName);   //gh undefined

   person2.fullName = 'Dev Tools';
   console.log(person2.fullName);
}

catch (e) {
    alert('You have not entered a string.');
};

//using throw
let person3 = {
    fName: 'Adam',
    lName: 'Paul',

    get fullName() {
        return `${person3.fName} ${person3.lName}`; 
    },

    set fullName(value) {
        // if(typeof value !== String) {
        //     throw new Error('You have not sent person 3 string.');
        // }
        let splited = value.split(' ');
        this.fName = splited[0];
        this.lName = splited[1];
    }

}

try {
    person3.fullName = 'hj ji';

    console.log(person3.fullName);
}

catch (e) {
    alert (e);
}



//reducing array
let arrSum = [2,4,6,7,8,9];

total = 0;
for( let val of arrSum) {
    total += val;
}
console.log(total);

let totalSum = arrSum.reduce(
    (accumulator, currentValue) => accumulator + currentValue , 0
)

console.log(totalSum);
 



console.log("Function Ends");
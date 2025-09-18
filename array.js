console.log(`
    
    
    
    
    `);

console.log ("Array Starts");

console.log(`
    
    
    `);


let numbers = [1,4,2,5];
//numbers = [1,4,2,5];
console.log(numbers);


//end->push
numbers.push(7);
console.log(numbers);

//start->unshift
numbers.unshift(9);
console.log(numbers);

//between->splice
numbers.splice(3, 0, 22, 44, 55, 66);
console.log(numbers);
numbers.splice(5, 2, 'a', 'b', 'c');
console.log(numbers);


//searching
console.log(numbers.indexOf(7)); //10
console.log(numbers.indexOf(90)); // -1

//check if no. exists in an array
if(numbers.indexOf(5) != -1)
    console.log('present'); 

console.log(numbers.includes(7)); //best practice
console.log(numbers.includes(88));

console.log(numbers.indexOf(3, 6)); //search from specific index


//references (above are primitives)
let cource = ['abcd', 'efgh'];
console.log(cource);

let courses = [
    {no:1, nam:'Santa'},
    {no:2, nam:'Banta'}

];
console.log(courses);

console.log(courses.indexOf({no:1, nam:'Santa'})); //-1 this is object
console.log(courses.includes({no:1, nam:'Santa'})); //false primitives vala no tsupported here


//for references callback functions are used

let course = courses.find(function(course) {
    return course.nam === 'Janta';

}); 
console.log(course);

//arrow function
let cour = courses.find(cour =>  cour.nam === 'Banta'); 
console.log(cour);


//removing a number
num = [1,3,4,5,6,,7,7,8];
console.log(num);

num.pop();
console.log(num);

num.shift();
console.log(num);

num.splice(4,2);
console.log(num);


//emptying an array
let numb = [1,3,5,6,8,9];
console.log(numb);

let numb2 = numb; //address copied

//numb = [];  //garbage collector cleans the array elements but issue is if we assign it to other say numb2
//console.log(numb);  //[]

//but
//console.log(numb2); //[1,3,5,6,8,9] that means that address is not clean yet 



//so method 1  most preferred
numb.length = 0;
console.log(numb);
console.log(numb2);

//method 2
// numb.splice(0, numb.length);
// console.log(numb);
// console.log(numb2);

//method 3
// while(numb.length > 0)
//     numb.pop();

// console.log(numb);
// console.log(numb2);



//combine arrays
//concat
//spread

let arr1 = [2,4,5,6];
let arr2 = [3,7,8,9];

// arr1 = arr1.concat(arr2);
// arr2 = arr1.concat(arr1);
combined = arr1.concat(arr2);
// console.log(arr1);
// console.log(arr2);
console.log(combined);


// combined.slice(3,5); //does not work
// console.log(combined);

let sliced = combined.slice(3,6); //index 3 included 6 excluded
//sliced = combined.slice(3); // from index 3 till end
//sliced = combined.slice(); // from index 0 till end basically copy of original array

console.log(sliced);


//spread
arr3 = [2,5,6,7];
arr4 = [4,5,6,7,8];

arr3 = [...arr3, ...arr4];
console.log(arr3);

arr4 = [23, 4, 'gh', ...arr3, 'vg', false, 0, ...arr4, true, 'ab', 56]
console.log(arr4);

//create copy
let another = [...arr4];
console.log(another);
console.log(typeof another); //object

let another2 = [arr4]; //different than above
console.log(another2);
console.log(typeof another2); //object



//iteration
//for-of loop
//for-each loop

let arrLoop = [23,4,56,6,77];

//for-of loop
for( let valu of arrLoop) {
    console.log(valu);
}

//for-each loop
arrLoop.forEach(function(num){
    console.log(num);
});

arrLoop.forEach(num => console.log(num));



//join arrays

let arrJoin = [23,55,77,54,22,13];
console.log(arrJoin);
// const joined = arrJoin.join();
// const joined = arrJoin.join(' ');
// const joined = arrJoin.join('');
const joined = arrJoin.join(',');
// const joined = arrJoin.join('ad');

console.log(joined);

let splited = joined.split(',');
console.log(splited);

//split on string to create an array
message2 = 'This is my splited message';
console.log(message2.split(' '));
console.log(message2.split(''));




//sorting
arrSort1 = [23.45,56,34,22,66];
console.log(arrSort1.sort());  //sorting works normal

arrSort2 = [3,56,21.4,7,9,45,0];
console.log(arrSort2.sort());  //sorting is not correct b/c sort internally works on string

//sorting on object
let arrObjSort = [
    {id:1, name:'pqrs'},
    {id:2, name:'jklm'}
];

let sortedObjArray = arrObjSort.sort(

);




//filtering
arrFil = [2,,4,-2,-6,0];

// let filtered = arrFil.filter(function(num){
//     return num>=0;
// });
let filtered = arrFil.filter(num => num>=0);
console.log(filtered);



//mapping
let arrMap = [2,45,6,66];

// let mapped = arrMap.map(function(num){
//     //return '4' * num;
//     return 'solution ' + num;
// });

let mapped = arrMap.map(num => 'solution ' + num);

console.log(mapped);

//mapping with object
let mapObject = [2, 4,-4, -6, 7];

let filtered1 = mapObject.filter(num => num>=0);
// let mapped1 = filtered1.map(function(num){
//     let obj = {value: num};
//     return obj;
// });

// let mapped1 = filtered1.map(function(num){
//     return {value: num};
// });

let mapped1 = filtered1.map(num =>{
    return {value: num};
});

console.log(mapped1);

//chaining
let filtered2 = mapObject
                .filter(num => num>=0)
                .map(num =>{ return {value: num} });

console.log(filtered2);



console.log ("Array Ends");
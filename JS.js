

//  1: Simple Addition

function add(a, b) {
  return a + b;
}
console.log(add(1, 3));     // 4
console.log(add(10, 2));   // 12




//  2: Check Even or Odd

function checkEvenOdd(num) {
  return num % 2 === 0 ? "even" : "odd";
}
console.log(checkEvenOdd(3));   // "odd"
console.log(checkEvenOdd(10));  // "even"




//  3: Maximum of Three Numbers

function findMax(a, b, c) {
  return Math.max(a, b, c);
}
console.log(findMax(1, 15, 23));  // 23
console.log(findMax(11, 2, 18));  //18



//  4: String Repeater

function repeatString(str, n) {
  return str.repeat(n);
}
console.log(repeatString("HI", 3)); // "HIHIHI"




//  5: Simple Object Return

function createPerson(name, age) {
  return { name: name, age: age };
}
console.log(createPerson("ASAD", 28)); 
// { name: "ASAD", age: 28 }




//  6: Array Sum

function arraySum(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(arraySum([1, 5, 3])); // 9
console.log(arraySum([]));       // 0


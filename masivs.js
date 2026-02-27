//1
let cats = [1, 2, 3];
cats[1] = 10;
console.log(cats);
//2

let fruts = ["mango", "banana", "apple"];
fruts.push("ananas");
console.log(fruts);
//3

const check = [20, 50, 150];
let suma = 0;

for (let div = 0; div < check.length; div++) {
  suma += check[div];
}
console.log(suma);
//4

const flies = [1, 2, 3, 4, 5];
for (let counter = 0; counter < flies.length; counter++) {
  console.log(flies[counter]);
}
//5

const students = ["Vasyl", "Yan", "Kira", "Oleksandr", "Mariya"];
for (
  let listOfStudents = 0;
  listOfStudents < students.length;
  listOfStudents++
) {
  if (students[listOfStudents].length > 5) {
    console.log(students[listOfStudents]);
  }
}
//6

const megamasiv = [450, 720, 1530, 3, 580, 41, 0, 58, 2500, 25];
const TheBiggest = Math.max(450, 720, 1530, 3, 580, 41, 0, 58, 2500, 25);
console.log(TheBiggest);
//7

const megamasiv2 = [324, 266, 659, 194, 968, 647, 111, 908, 147, 758];
for (let megaI = 0; megaI < megamasiv2.length; megaI++) {
  if (megamasiv2[megaI] % 2 === 0) {
    console.log(megamasiv2[megaI]);
  }
}


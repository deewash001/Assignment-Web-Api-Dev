console.log("hellooo ");

let a: number = 20;
let b: number = 30;
let isPresent: boolean = true;

let c: number = a + b;

let rank: number | null = null;
let student: string | undefined = undefined;

let studentId: any = "xyz";
studentId = 911;

// Arrays
let fruits: string[] = ["mango", "orange", "apple"];

let listOfNumber: number[] = [10, 20, 30, 40, 50, 60.7, 80, 90, 100];

// Filter
console.log(listOfNumber.filter((number) => number >= 50));

// Includes
console.log(fruits.includes("orange"));

// IndexOf
console.log(fruits.indexOf("apple"));

let studentDetails: [studentId: number, studentName: String, studentContact: number, studentAddress: string]
[911, "Diwash", 9898989898, "helloo"]



// Map
fruits.map((fruit) => {
  console.log(fruit);
});

console.log(typeof studentId);

console.log("student", student);

student = "Ramey";
rank = 0;

console.log("student", student);
console.log("student rank", rank);
console.log("student present", isPresent);
console.log("Hello I am " + name);
console.log("Sum is", c);

// Functions
function helloNepal(message: string): void {
  console.log(`${message}`);
}

function stopWithError(message: string): never {
  throw new Error("Error message " + message);
}

helloNepal("Hello and namaste. I am ts");

// This throws an error and stops normal execution.
stopWithError("service storage is full");

type Status = "Pending" | "Confirm" | "Error"
let checkStatus: Status = "Confirm"
enum statusCode{
    Error404 = "404",
    internalServerError = "500",
    Created = "201",
    Success= "200"
}
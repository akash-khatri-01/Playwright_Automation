//export {};
let message1 : string = "Hello, World!";
message1 = "Hello, TypeScript!";
console.log(message1);

let age1 : number = 28;
console.log(age1);

let numbers1 : number[] = [1, 2, 3];
console.log(numbers1);

let isActive : boolean = true;
console.log(isActive);

function add(a: number, b: number): number {
    return a + b;
}

console.log(add(2, 3));

let user : { name: string; age: number } = {
    name: "Akash",
    age: 28
};
console.log(user);
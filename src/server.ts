console.log("EXECUTED");
import moment  from "moment";
const currentTime = moment().format("YYYY MM DD")
const person: string = 'Joseph';
const count: number = 100

let box: string;
box = 'Hello World';

const count2: number = 100;
let stage: string | number = 'hello' // string yoki number ikkalasiham bo'laveradi degani

stage = 26;

const pending: boolean = true;

//interface --> huddiki soya 

interface Person{
    name: string,
    age:number,
    nationality: string
}

const person2: Person ={
    name: "Joseph",
    age: 20,
    nationality: "Uzbek"
}

let skills: string[];
let skills2: number[];

skills = ['Problem Solving', 'software design', 'programming']
skills2 = [26,19,20]

class Person3 {
    age: number;
    firstName: string;
    lastName: string;

    constructor(age:number, firstName:string, lastName: string){
        this.age = age;
        this.firstName = firstName;
        this.lastName = lastName;
    }
}

const newPerson = new Person3(20,'Joseph', 'Jacob');
console.log(newPerson);
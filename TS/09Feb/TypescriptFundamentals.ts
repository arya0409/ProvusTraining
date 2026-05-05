// //Typescript has static type system i.e data types are checked at the time of typing

let cityName: string = "Pune";
console.log(cityName);
// //cityName=930;//error
cityName="Jaipur";
console.log(cityName);


let cityName1: string = "Pune";
// TS knows this is a string. If you try to treat it like a number:
console.log(cityName1)
//cityName1= 123; // ERROR: Type 'number' is not assignable to type 'string'.


//Arrays in Typescript

let arr: number[]=[56,43,42,98,105];
console.log(arr);
arr.push(92);
console.log(arr);
//arr.push("hello");//error

//classes in ts
class Person{
    name:string;
    age:number;
    constructor(name:string,age:number){
       this.name=name;
       this.age=age;

    }
    speak(){
        console.log(this.name+" of age "+this.age+" is speaking!");
    }

}

let john=new Person("john",21);
let soham=new Person("soham",25);
john.speak();
soham.speak();


//functions in ts
function greetToPerson(name:string) :string{
    return `hello ${name}`;
    
}
let greet:string=greetToPerson("Balaji");
console.log(greet);

let sum:(num1:number, num2:number)=> number= (num1,num2)=> {
    return num1+num2;
}
console.log(`sum: ${sum(54,97)}`);

//union type --> allows variable to accept values of multiple types
let variableUnknown :string | boolean ;
variableUnknown=true;
console.log(variableUnknown);
variableUnknown="Hello world!";
console.log(variableUnknown);
//variableUnknown=34;//error

//any  --> it disables the typechecking for that particular variable
let variableOfAnyType: any;
variableOfAnyType=false;
console.log(variableOfAnyType);
variableOfAnyType=78;
console.log(variableOfAnyType);
variableOfAnyType="hello world";
console.log(variableOfAnyType);

//defining Arrays
let A:string[]=["hello","world"];
console.log(A);

let B: Array<string>=["this","is","string","array"];
console.log(B)

//readonly arrays
let readOnlyArray:readonly string[]=["hello","world"];
console.log(readOnlyArray);
//readOnlyArray.push("WillNotBeAdded");//error
//console.log(readOnlyArray);
//console.log(readOnlyArray.pop()); //error
let str:string=readOnlyArray[0];
console.log(str);


//union
let unionVariable: 'hello' |'world' |'ABC';
// console.log(unionVariable);//logs undefined

//unknown is way more safe than any --> any is type that it might be not assigned till variable is accessed
//unknown on other hand knows that it will be assigned with a type before it is being accessed

let unknownVariable: unknown;
console.log(typeof unknownVariable);//logs undefined

let unknownVariable1: unknown="hello";
console.log(typeof unknownVariable1);//logs string

//optional type
function getCoffee(kind?:string):string {
    if(kind){
        return`served ${kind} coffee`;
    }
    else{
        return `served normal coffee`;
    }
}
console.log(getCoffee());
console.log(getCoffee('black'));

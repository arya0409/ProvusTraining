// //Typescript has static type system i.e data types are checked at the time of typing
// let cityName: string = "Pune";
// console.log(cityName);
// //cityName=930;//error
// cityName="Jaipur";
// console.log(cityName);
var cityName = "Pune";
// TS knows this is a string. If you try to treat it like a number:
console.log(cityName);
//cityName = 123; // ERROR: Type 'number' is not assignable to type 'string'.
//Arrays in Typescript
var arr = [56, 43, 42, 98, 105];
console.log(arr);
arr.push(92);
console.log(arr);
//arr.push("hello");//error
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.speak = function () {
        console.log(this.name + " of age " + this.age + " is speaking!");
    };
    return Person;
}());
var john = new Person("john", 21);
var soham = new Person("soham", 25);
john.speak();
soham.speak();
function greetToPerson(name) {
    return "hello ".concat(name);
}
var greet = greetToPerson("Balaji");
console.log(greet);
var sum = function (num1, num2) {
    return num1 + num2;
};
console.log("sum: ".concat(sum(54, 97)));
//union type --> allows variable to accept values of multiple types
var variableUnknown;
variableUnknown = true;
console.log(variableUnknown);
variableUnknown = "Hello world!";
console.log(variableUnknown);
//variableUnknown=34;//error
//any  --> it disables the typechecking for that particular variable
var variableOfAnyType;
variableOfAnyType = false;
console.log(variableOfAnyType);
variableOfAnyType = 78;
console.log(variableOfAnyType);
variableOfAnyType = "hello world";
console.log(variableOfAnyType);
//defining Arrays
var A = ["hello", "world"];
console.log(A);
var B = ["this", "is", "string", "array"];
console.log(B);
//readonly arrays
var readOnlyArray = ["hello", "world"];
console.log(readOnlyArray);
//readOnlyArray.push("WillNotBeAdded");//error
//console.log(readOnlyArray);
//console.log(readOnlyArray.pop()); //error
var str = readOnlyArray[0];
console.log(str);
//union
var unionVariable;
// console.log(unionVariable);//logs undefined
//unknown is way more safe than any --> any is type that it might be not assigned till variable is accessed
//unknown on other hand knows that it will be assigned with a type before it is being accessed
var unknownVariable;
console.log(typeof unknownVariable); //logs undefined
var unknownVariable1 = "hello";
console.log(typeof unknownVariable1); //logs string
//optional type
function getCoffee(kind) {
    if (kind) {
        return "served ".concat(kind, " coffee");
    }
    else {
        return "served normal coffee";
    }
}
console.log(getCoffee());
console.log(getCoffee('black'));

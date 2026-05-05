//objects
var bike = {
    name: "BMW",
    engine: 2200,
    brake: "disc"
};
var car = bike;
console.log(car);
var studentInfo = {
    name: "hello",
    rollNo: 34,
    class: "BE",
    marks: 98
};
var student1 = function (updateProperty) {
    console.log("updating the student data with ", { updateProperty: updateProperty });
};
student1({ name: "NameUpdated" });
//Required
var student2 = function (studentInfo) {
    console.log("displaying the student data :\n ".concat(JSON.stringify(studentInfo)));
};
student2(studentInfo);
var student3 = {
    name: "ABC",
    rollNo: 23
};
console.log(student3);
var student4 = {
    name: "PQR",
    rollNo: 45,
    marks: 96
};
console.log(student4);
//as keyword
// Type Narrowing, optional values
//defining shape of an object
//Array of type:
var studentOne = {
    name: "One",
    rollNo: 1,
    class: "BE",
    marks: 98
};
var studenTwo = {
    name: "Two",
    rollNo: 2,
    class: "BE",
    marks: 98
};
var studentThree = {
    name: "Three",
    rollNo: 3,
    class: "BE",
    marks: 98
};
var studentFour = {
    name: "Four",
    rollNo: 4,
    class: "BE",
    marks: 98
};
var studentFive = {
    name: "Five",
    rollNo: 5,
    class: "BE",
    marks: 98
};
var studentDetails = [studentOne, studenTwo, studentThree, studentFour, studentFive];
console.log(studentDetails);
//Tuples
var studentTuple;
var studentTupleImplementation = ["this is string", 0, true];
console.log(studentTupleImplementation);

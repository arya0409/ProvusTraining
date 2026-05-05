//objects

type vehicle={
    name:string,
    engine:number | string,
}

const bike={
name:"BMW",
engine:2200,
brake:"disc"
}

const car:vehicle=bike;

console.log(car);


//partial

type student={
    name:string,
    rollNo:number,
    class:number | string,
    marks:number
}

const studentInfo:student={
    name:"hello",
    rollNo:34,
    class:"BE",
    marks:98

}

const student1=(updateProperty:Partial<student>) => {
    console.log(`updating the student data with `,{updateProperty});
}
student1({name:"NameUpdated"});

//Required

const student2=(studentInfo:Required<student>) => {
    console.log(`displaying the student data :\n ${JSON.stringify(studentInfo)}`);
}

student2(studentInfo);

//Pick
type studentType3=Pick<student,"name" |"rollNo">
const student3:studentType3={
name:"ABC",
rollNo:23
}

console.log(student3);

//omit

type studentWithoutClass=Omit<student,"class">

const student4:studentWithoutClass={
    name:"PQR",
    rollNo:45,
    marks:96
}

console.log(student4);


//as keyword


// Type Narrowing, optional values
//defining shape of an object


//Array of type:


const studentOne:student={
    name:"One",
    rollNo:1,
    class:"BE",
    marks:98
}
const studenTwo:student={
    name:"Two",
    rollNo:2,
    class:"BE",
    marks:98
}
const studentThree:student={
    name:"Three",
    rollNo:3,
    class:"BE",
    marks:98
}
const studentFour:student={
    name:"Four",
    rollNo:4,
    class:"BE",
    marks:98
}
const studentFive:student={
    name:"Five",
    rollNo:5,
    class:"BE",
    marks:98
}


const studentDetails:Array<student>=[studentOne,studenTwo,studentThree,studentFour,studentFive]
console.log(studentDetails);


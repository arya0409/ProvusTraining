
class Car{
    static vehicleType:string="CAR";
    
}

console.log(Car.vehicleType);//static properties can be callled using classUname there is no need of an object to call them
//console.log(car1.vehicleType); //error --> does not belong to any specific object, static property belongs to class itself
Car.vehicleType="CAR2"; // can be changed outside the class but once changed the value changes for every instance of class
console.log(Car.vehicleType);


abstract class Vehicle{

    isMusicPresent:boolean=true;
    //default method
    start(){
        return "vehhicle starting with sound burrr burrr!!"
    }

    abstract brake():string;
}

class Bike extends Vehicle{
    
    brake():string{
        return "disc brake"
    }
}
const bike=new Bike();
console.log(bike.brake());
console.log(bike.isMusicPresent);
console.log(bike.start());


//Interfaces

interface User{
    Uname:string;
    id:number;
    isOnboard:boolean;

    greet():void;

}

class Employee1 implements User{
    Uname="Employee1";
    id=1;
    isOnboard=true;

    greet(){
        console.log("Hello i am an Employee!");
    }
}
const employee1=new Employee1();
employee1.greet();
console.log(employee1);



//composition

class Heater{
    heat():string{
        return "heating water in parent class";
    }
}

class HeaterSubclass{
    constructor(private heater:Heater){ }

    heatInSubclass(){
        console.log(this.heater.heat());
    }
}
const parentHeater=new Heater;
const heat=new HeaterSubclass(parentHeater);
heat.heatInSubclass();



interface A1{
    displayMessage():string;
}
interface B1{
    displayNumber():number;
}


class C implements A1,B1{
    displayMessage(){
        return "hello";
    }
    displayNumber(): number {
        return 10;
    }
}

//merging of interfaces
interface ABC{
    name:string;
}
interface ABC{
    age:number;
}

const PQR:ABC={
    name:"two interfaces of same name ABC are merged into PQR object",
    age:78
}

//console.log(ABC); //Error --> ABC only refers to type but is being used as value here
console.log(PQR);

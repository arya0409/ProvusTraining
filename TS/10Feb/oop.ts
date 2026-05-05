
// class Person{
//     name:string;
//     age:number;
   
// }

// const abc=new Person();;
// abc.name="ABC";
// abc.age=54;
// console.log(abc);


class Person{
    name:string;
    age:number;
    constructor(name:string,age:number)
    {
        this.name=name;
        this.age=age;
    }
}
    
const pqr=new Person("PQR",24);
console.log(pqr);

//ACCESS MODIFIERS

class Company{
    public name:string;
    public id:number;
    // private productToLaunch:string;
    // getProductToLaunch(){
    //     return this.productToLaunch;
    // }
    // setProductToLaunch(productToLaunch:string){
    //     this.productToLaunch=productToLaunch;
    // }
    constructor(name:string,id:number){
        this.name=name;
        this.id=id;
    }
}

const provus=new Company("PROVUS",11111);
console.log(provus);
// provus.setProductToLaunch("CPQExpress");
// console.log(provus.getProductToLaunch());
console.log(provus);

class Employee{
    public belongsToCompany:boolean=true;
    name:string;
    employeeId:number;
    salary:number=300000;

    private techStack:Array<string>=["DSA","OOP"];
    getTeckStack():Array<string>{
        return this.techStack;
    }

    protected protectedData:string="Protected data about employee";


    // can be declared as 
    // #techStack:Array<string>=["DSA","OOP"];
    //  getTeckStack():Array<string>{
    //     return this.#techStack;
    // }



    // No multiple constructor implementations allowed as TS compile down to JS and JS lacks runtime type information and cannot distinguish constructors based on their no and type of arguments
    // constructor(name:string,employeeId:number);
    // {
    //     this.name=name;
    //     //this.salary=salary;
    //     this.employeeId=employeeId;
    // }


    constructor(name:string,employeeId:number,salary:number){
        this.name=name;
        this.salary=salary;
        this.employeeId=employeeId;
    }
    
}


class Manager extends Employee{
    
    department:string;
    //salary:number;
    constructor(name:string,employeeId:number,salary:number,department:string){
        super(name,employeeId,salary);
        this.department=department;
    }

    //accessing protected data from parent class in child class
    getProtectedData():string{
        return this.protectedData;
    }
}

const employee=new Employee("Employee1",2001,90000);
console.log(employee.salary);
const manager=new Manager("Manager1",1001,100000,"Software engg");
console.log(manager.salary);
manager.salary=500000;
console.log(manager.salary);

//Access specifiers

//private
console.log(employee.getTeckStack());
//console.log(employee.techStack); //error as the property is private
console.log(manager.getProtectedData()); //no error


//public --> default access modifier

console.log(manager.belongsToCompany);



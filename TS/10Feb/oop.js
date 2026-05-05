// class Person{
//     name:string;
//     age:number;
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var _Employee_techStack;
// }
// const abc=new Person();;
// abc.name="ABC";
// abc.age=54;
// console.log(abc);
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    return Person;
}());
var pqr = new Person("PQR", 24);
console.log(pqr);
//ACCESS MODIFIERS
var Company = /** @class */ (function () {
    // private productToLaunch:string;
    // getProductToLaunch(){
    //     return this.productToLaunch;
    // }
    // setProductToLaunch(productToLaunch:string){
    //     this.productToLaunch=productToLaunch;
    // }
    function Company(name, id) {
        this.name = name;
        this.id = id;
    }
    return Company;
}());
var provus = new Company("PROVUS", 11111);
console.log(provus);
// provus.setProductToLaunch("CPQExpress");
// console.log(provus.getProductToLaunch());
console.log(provus);
var Employee = /** @class */ (function () {
    // No multiple constructor implementations allowed as TS compile down to JS and JS lacks runtime type information and cannot distinguish constructors based on their no and type of arguments
    // constructor(name:string,employeeId:number);
    // {
    //     this.name=name;
    //     //this.salary=salary;
    //     this.employeeId=employeeId;
    // }
    function Employee(name, employeeId, salary) {
        this.belongsToCompany = true;
        this.salary = 300000;
        //private techStack:Array<string>=["DSA","OOP"];
        // can be declared as 
        _Employee_techStack.set(this, ["DSA", "OOP"]);
        this.protectedData = "Protected data about employee";
        this.name = name;
        this.salary = salary;
        this.employeeId = employeeId;
    }
    Employee.prototype.getTeckStack = function () {
        return this.techStack;
    };
    return Employee;
}());
_Employee_techStack = new WeakMap();
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    //salary:number;
    function Manager(name, employeeId, salary, department) {
        var _this = _super.call(this, name, employeeId, salary) || this;
        _this.department = department;
        return _this;
    }
    //accessing protected data from parent class in child class
    Manager.prototype.getProtectedData = function () {
        return this.protectedData;
    };
    return Manager;
}(Employee));
var employee = new Employee("Employee1", 2001, 90000);
console.log(employee.salary);
var manager = new Manager("Manager1", 1001, 100000, "Software engg");
console.log(manager.salary);
manager.salary = 500000;
console.log(manager.salary);
//Access specifiers
//private
console.log(employee.getTeckStack());
//console.log(employee.techStack); //error as the property is private
console.log(manager.getProtectedData()); //no error
//public --> default access modifier
console.log(manager.belongsToCompany);

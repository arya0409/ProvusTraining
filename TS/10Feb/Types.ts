
//intersection

type car={brake:string}
type bike={gear:number}


type vehicle1=car & bike;

// let suzuki:vehicle1;

// let suzuki:vehicle1={
//     brake:'disc',
//     gear:4
// };
//console.log(suzuki);


//type assertion
let suzuki={} as vehicle1;
suzuki.brake='disc';
suzuki.gear=4;
console.log(suzuki);


//optional properties

type user={
    name:string,
    rollNo:number,
    bio?:string
}

const user1:user={name:"user1",rollNo:45}
console.log(user1);
user1.rollNo=55;
console.log(user1);//can change the rollNo
const user2:user={name:"user2",rollNo:45, bio:"Hey I am the user with bio and bio is optional"}
console.log(user2);
// const user3:user={name:"user1",bio:"I have bio, a optional property but don't have rollNo so I will throw a compilation error"}//error
// console.log(user3);//error

type device={
    readonly deviceType:string,
    deviceNo:number
}

const device1:device={deviceNo:67,
    deviceType:'Mobile'
}

//device1.deviceType='Laptop';//error as deviceType is readOnly property

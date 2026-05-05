//intersection
// let suzuki:vehicle1;
// let suzuki:vehicle1={
//     brake:'disc',
//     gear:4
// };
//console.log(suzuki);
//type assertion
var suzuki = {};
suzuki.brake = 'disc';
suzuki.gear = 4;
console.log(suzuki);
var user1 = { name: "user1", rollNo: 45 };
console.log(user1);
user1.rollNo = 55;
console.log(user1); //can change the rollNo
var user2 = { name: "user2", rollNo: 45, bio: "Hey I am the user with bio and bio is optional" };
console.log(user2);
var device1 = { deviceNo: 67,
    deviceType: 'Mobile'
};
//device1.deviceType='Laptop';//error as deviceType is readOnly property

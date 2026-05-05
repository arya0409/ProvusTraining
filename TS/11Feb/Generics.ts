
//generic interfaces
interface A <T>{
    content:T;
    name:string
}
const a:A<string>={
    name:"A",
    content:"mjhbvvgh"
}

const b:A<number>={
    name:"B",
    content:90
}

console.log(a);
console.log(b);


function displayElements<T>(arr:Array<T>){
    arr.forEach((element:T) => {
        console.log(element);
    });
}

displayElements(["hello","all","provus","employees","how","are","you","doing","?"]);
displayElements([1,2,3,4,5,6,7,8,9,10]);

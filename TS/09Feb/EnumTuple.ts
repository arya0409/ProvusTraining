//Arrays

let A:string[]=["hello","world"];
console.log(A);

let B: Array<string>=["this","is","string","array"];
console.log(B)


//Tuples

let studentTuple: [string, number, boolean];
const studentTupleImplementation = ["this is string", 0, true];
console.log(studentTupleImplementation);


//Enums

enum fruitList {
    MANGO, STRAWBERRY, JAMUN, IMLI, BLUEBERRY, KIWI, CHIKOO, AVACADO
}

console.log(`I like many fruits, mostly ${fruitList.MANGO}, ${fruitList.CHIKOO} and much more. But I should also eat ${fruitList.KIWI} and ${fruitList.AVACADO} as they are healthy for me`);
     //output ==> I like many fruits, mostly 0, 6 and much more. But I should also eat 5 and 7 as they are healthy for me

enum fruitListWithNumbers {
    MANGO=1, STRAWBERRY, JAMUN, IMLI, BLUEBERRY, KIWI, CHIKOO, AVACADO
}

console.log(fruitListWithNumbers[2]);//OUTPUT ==> STRAWBERRY


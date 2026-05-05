//Tuples
var studentTuple;
var studentTupleImplementation = ["this is string", 0, true];
console.log(studentTupleImplementation);
//Enums
var fruitList;
(function (fruitList) {
    fruitList[fruitList["MANGO"] = 0] = "MANGO";
    fruitList[fruitList["STRAWBERRY"] = 1] = "STRAWBERRY";
    fruitList[fruitList["JAMUN"] = 2] = "JAMUN";
    fruitList[fruitList["IMLI"] = 3] = "IMLI";
    fruitList[fruitList["BLUEBERRY"] = 4] = "BLUEBERRY";
    fruitList[fruitList["KIWI"] = 5] = "KIWI";
    fruitList[fruitList["CHIKOO"] = 6] = "CHIKOO";
    fruitList[fruitList["AVACADO"] = 7] = "AVACADO";
})(fruitList || (fruitList = {}));
console.log("I like many fruits, mostly ".concat(fruitList.MANGO, ", ").concat(fruitList.CHIKOO, " and much more. But I should also eat ").concat(fruitList.KIWI, " and ").concat(fruitList.AVACADO, " as they are healthy for me"));
//output ==> I like many fruits, mostly 0, 6 and much more. But I should also eat 5 and 7 as they are healthy for me
var fruitListWithNumbers;
(function (fruitListWithNumbers) {
    fruitListWithNumbers[fruitListWithNumbers["MANGO"] = 1] = "MANGO";
    fruitListWithNumbers[fruitListWithNumbers["STRAWBERRY"] = 2] = "STRAWBERRY";
    fruitListWithNumbers[fruitListWithNumbers["JAMUN"] = 3] = "JAMUN";
    fruitListWithNumbers[fruitListWithNumbers["IMLI"] = 4] = "IMLI";
    fruitListWithNumbers[fruitListWithNumbers["BLUEBERRY"] = 5] = "BLUEBERRY";
    fruitListWithNumbers[fruitListWithNumbers["KIWI"] = 6] = "KIWI";
    fruitListWithNumbers[fruitListWithNumbers["CHIKOO"] = 7] = "CHIKOO";
    fruitListWithNumbers[fruitListWithNumbers["AVACADO"] = 8] = "AVACADO";
})(fruitListWithNumbers || (fruitListWithNumbers = {}));
console.log(fruitListWithNumbers[2]);

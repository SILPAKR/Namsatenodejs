require("./xyz");
const { calculateMultiply, calculateSum } = require("./calculate/index");
var name = "Namste NodeJS";
const data = require("./data.json");
console.log(data);

var a = 10;
var b = 20;
calculateSum(a, b);
calculateMultiply(a, b);

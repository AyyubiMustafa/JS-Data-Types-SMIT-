// JS have 8 Datatypes which Is Divide In Two mian parts 1- Primitive 2- Non primitive

//                          -------------------  1 - Primitive Data Types -----------------------
//             Primitive values are single units of data that are immutable (cannot be altered after creation)


// 1.1 - Strings
var string_1 = "Ayyubi";
var string_2 = "Muhammad";
var string_3 = "Mustafa";
var string_4 = "Ayyubi Muhammad Mustafa";
var string_5 = "Ayyubi Muhammad Mustafa Kazimi";

// printing Strings
console.log(string_1);
console.log(string_2);
console.log(string_3);
console.log(string_4);
console.log(string_5);
console.log(typeof(string_1)); // typeof() Use for checking type of a variable

// 1.2 - Numbers
var Number_1 = 22;
var Number_2 = 33;
var Number_3 = 44;
var Number_4 = 66;
var Number_5 = 777;

// printing Numbers
console.log(Number_1);
console.log(Number_2);
console.log(Number_3);
console.log(Number_4);
console.log(Number_5);
console.log(typeof(Number_1));

// 1.3 Boolean
var nameIsAyyubi = true;
var numIsAhmed = false;

// printing Boolean
console.log(nameIsAyyubi);
console.log(numIsAhmed)
console.log(typeof(nameIsAyyubi));


// 1.4 - Undefined 
var uD = undefined; // variable which value is not defined yet

// printing Undefinde
console.log(uD);
console.log(typeof(uD));


// 1.5 - BigInt
var BigInt = 23435443254354355666n; // use for big and large intiger firstly numbers and "n" in last
var BigInt2 = 1122n;
var BigInt3 = 23438880777777766n;
var BigInt4 = 252026n;

// printing BigInt
console.log(BigInt);
console.log(BigInt2);
console.log(BigInt3);
console.log(BigInt4);
console.log(typeof(BigInt));


// 1.6 - Null 
var Nl = null; // variable which value is not defined yet

// printing Undefinde
console.log(Nl);
console.log(typeof(Nl));


// 1.7 - Symbol
var sB = Symbol("AmmA") ; // Use for hidden key object property

// printing Undefinde
console.log(sB);
console.log(typeof(sB));




//                            ----------------------- 2 - Non primitive -------------------------

//             Objects are structural types that hold complex data collections as key-value pairs or ordered lists.

// 2.1 - Array : An ordered list of values index-mapped from 0. Technically a specialized type of object in JavaScript.
var myFavoriteColors = ["Black", "Blue", "Dark Blue", "Dark Brown"];
var currentSkills = ["Ms Office", "Html", "Css", "BootStrap", "JS Basic", "Python Basic"];
var currentDiplomasInProccess = ["Modren web and application Development", "ADSE", "Agentic Ai", "DAE In Software Engineering"];
var numbers = []

// printing array
console.log(myFavoriteColors);
console.log(currentDiplomasInProccess);
console.log(currentSkills);
console.log(typeof(myFavoriteColors)) // for checking type.

//                                       ------------- Array Methods --------------

// 1 - .

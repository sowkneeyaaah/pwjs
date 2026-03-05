var a = 10;//var is out of scope of function block
//scope of var is global or function scope
//global variable
function test() {//function block starts
    var a = 20;
    console.log(a);//20
    if(true){
        var a = 30;
        console.log(a);//30
    }
    console.log(a);//30
}//function block ends
test();
console.log(a);//10

var browser = "chrome";
var browser = "firefox";
// re declarartion is allowed in var

var t = 10;
t = 20;
console.log(t);//20
//re assignment is allowed in var

//hoisting with var
console.log(x);//undefined
var x = 10;
//variable declaration is hoisted but not the initialization

//let is block scoped
let b = 20;
function rest(){
    let b = 30;
    console.log(b);//30
    if(true){
        let b = 40;
        console.log(b);//40
    }
    console.log(b);//30
}
rest();//calling the function
console.log(b);//20
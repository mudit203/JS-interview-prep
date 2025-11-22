//THERE ARE MANY WAYS TO DECLARE AND USE A FUNCTION
//1:- FUNCTION STATEMENTS

// function a(){
//     console.log("this is function a");
// }
// a();

//-----------------------------------------------------------------------

//2:- FUNCTION EXPRESSIONS:- STORING FUNCTION IN A VARIABLE AND TEN USING IT

// var b=function(){
//     console.log("this is function b");
// }
// b();

//------------------------------------------------------------------------

// THE DIFFERENCE BETWEEN THEM IS THAT WE CANNOT DO HOISTING IN THE FUNCTION EXPRESSIONS METHOR AS IN THAT CASE IT IS TREATED LIKE A NORMAL VIDEO
//AS WE KNOW IN HOISTING, FUNCTIONS ARE HOISTED WITH THE FULL FUNCTION BODY, SO WE CAN LOG AND USE THEM BEFORE THE DECLARATION LINE IN THE CODE IS HIT
//SO THE FUNCTION STATEMENTS RE HOISTED AND BECAUSE THE FUNCTION EXPRESSIONS ARE TREATED AS A VARIABLE SO WE CAN'T ACCESS THEM BEFORE INITIALIZATION AS 
//IT IS NOT HOISTED.


//EXAMPLE:-

// greet(); // ❌ TypeError: greet is not a function

// var greet = function(){
//   console.log("Hi");
// }

//WHY? BECAUSE VAR IS HOISTED WITH "UNDEFINED" SO IF WE TRY TO CALL UNDEFINED, IT GIVES ERROR,When JS runs greet() before assignment, it tries to call undefined.

//-----------------------------------------------------------------------------------------------------------------------

//ANONYMOUS FUNCTIONS:- FUNCTIONS WITHOUT A NAME ARE CALLED ANONYMOUS FUNCTIONS

// function (){
//     console.log("a")
// }

//IT IS USED IN PLACE WHERE FUNCTIONS ARE USED AS VALUES, LIKE WE STUTIED ABOVE IN FUNCTION EXPRESSIONS.

//------------------------------------------------------------------------------------------------------------------------

//NAMED FUNCTION EXPRESSIONS:
//A FUNCTION EXPRESSSION WITH A NAMED FUNCTION IS CALLED NAMED FUNCTION EXPRESSION

// var a= function x(){
//console.log("thsi is a named function expression")
//}

//THERE IS A CATCH ABOUT NAMEF FUNCTION EXPRESSIONS

// FOR EXAMPLE:- HERE IS OUR NAMED FUNCTION EXPRESSION

// var a= function x(){
// console.log("thsi is a named function expression")
// }

//IF WE CALL a(),THEN IT WILL WORK, BUT IF WE CALL x(), THEN WHAT WILL HAPPEN????? WE CANT ACCESS IT

//a();     OUTPUT:- this is a named function expression
//x();       OUTPUT:- ERROR:-  ReferenceError: x is not defined

// WE CAN ONLY ACCESS FUNCTION X INSIDE THE SCOPE OF ITSELF

// var a= function x(){
// console.log(x)
// }

//OUTPUT:- NO ERROR. WILL WORK IN BROWSER

//---------------------------------------------------------------------------------------------------------------------------------

//DIFFERENCE BETWEEN PARAMETERS AND ARGUMENTS (INTERVIEW QUESTION):

// When we creat a function  & put some variables in this ( ) that is our "PARAMETERS"
//        For Ex - function ab( param1, param2 ){
//                               console.log("
//                       }
//        & When we call this function & pass a variabel in this ( ) that is our "ARGUMENTS"
//        For Ex - ab( 4, 5 );

//---------------------------------------------------------------------------------------------------

//WHAT ARE FIRST CLASS FUNCTIONS:-
// The Ability of to functions as value,
// *     Can be passed as an Argument,
// *     Can be executed inside a closured function &
// *     Can be taken as return form.
//        For Ex - var b = function(param){
//                              return function xyz(){
//                                      console.log(" F C F ");
//                              }
//                      } 

//--------------------------------------------------------------------------------

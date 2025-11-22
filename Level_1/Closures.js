//FUNCTION ALONG WITH LEXICAL SCOPE IS CALLED CLOSURE
//we can also say that a function bundled along with its lexical scope is called closure


//IN A CLOSURE EVERYTHING IS REMEMBERED:-
//EXAMPLE:-

// function x(){
//     var x=5;
//     function y(){
//         console.log(x);          THIS WILL PRING 5,SIMPLEST EXAMPLE OF CLOSURE- FUNCTION Y INSIDE X IS LOGGING VARIABLE X WHICH IS DECLARED IN FUNCTION X, THIS MEANS THAT THE FUNCTION Y IS HAVING A CLOSURE WITH FUNTION X WHERE IT CAN ACCESS ITS VARIABLES
//     }
//     y();
// }
// x();



// function x(){
//     var x=5;
//     x=7
//    return function y(){      HERE THE FUNCTION X IS RETURNING THE FUNCTION Y AND WE ARE CALLING Y IN THE OUTERMOST SCOPE BY STORING IT INSIDE Z, ANF AFTER DECLARING X=5 WE HAVE CHANGED ITS VALUE IN THE NEXT STEP AND THE NEW VALUE IS PRINTED, THAT MEANS THE CLOSURES CONTAINS 'REFERENCE' TO THE VARIABLES
//         console.log(x);
//     }
    
// }
// var z=x()
// z()



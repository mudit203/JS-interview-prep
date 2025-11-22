//NOW THIS IS SOME CMOPLEX PART OF CLOSURES, HERE OUT TASK IS TO PRINT PRINT NUMBERS IN INCREASING ORDER EITH TIME WHICH IS MULTIPLE TO i*1000, 
//THE BELOW CODE IS WRONG WHICH CONFUSES MANY PEOPLE, LETS UNDERSTAND WHY ITS WRONG, 
//ITS OUTPUT WILL BE  5 5 5 5 5 ?? WHY.

//LETS UNDERSTAND:
//HERE INSIDE THE FOR LOOP, WE HAVE USED VAR, WHICH IS NOT BLOCK SCOPED, MEANS IT CAN BE ACCESSED OUTSIDE ITS BLOCKDED AND ITS VALUE CAN BE CHANGES OUTSIDE OF THE BLOCK
//NOW FOR EACH ITERATION, SETTIMEOUT CREATES A NEW EXECUTION SPCE WITH VARIABLE i ALONG WITH THE LEXICAL SCOPE OF i WHICH IS CALLED ITS "CLOSURE". REMEMBER:- CLOSURES ALWAYS CONTAIN THE REFERENCE OF THE VARIABLES
//SO IN EACH EXECUTION SPACE OF THE SETTIMEOUT, THE SAME REFERENCE OF VAR i IS CONAINED, AND AT THE END OF THE LOOP, THE VALUE OF I IS 5, SO IT WILL PRINT 5 5 5 5 5.

//-------------------------------------------------------------

// const x = () => {
//     for (var i = 0; i <= 4; i++) {
//         setTimeout(() => {
//          console.log(i);
//         },1000)
//     }

// }
// x();

//--------------------------------------------------------------------------



//NOW TO MAKE IT WORK PROPERLY, THE SOLUTION IS USING "LET" INSTEAD OF "VAR",BECAUSE LET IS BLOCK SCOPED, MEANS IT CAN BE ONLY ACCESSED INSIDE ITS BLOCKED, SO ON EVERY ITERATION WHEN THE SETTIMEOUT 
//MAKES THE EXECUTION SPACE, A NEW I VARABLE IS CONTAINED INSIDE WITH THE INCREMENTED VALUE, THAT IS WHY WHEN THE SETTIMEOUT CALLS ARE PUSHED T THE EXECUTION CONTEXT, IT PRINTS 1 2 3 4 5

// const x = () => {
//     for (let i = 0; i <= 4; i++) {
//         setTimeout(() => {
//          console.log(i);
//         },1000)
//     }

// }
// x();

//------------------------------------------------------------------------------------------

//IN THE INTERVIEW IF THE INTERVIEWER ASKS YOU TO DO WITHOUT USING LET THEN WE CAN DO IT LIKE THIS B ADDING THE SETTIMEOUT INSIDE THE LOOP INSIDE A FUNCTION WHICH IS CALLED
//WITH THE NEW VALUE OF i IN THIS WAY EVERYTIME WE PROVIDE SETTIMEOUT EXECUTION SPACE WITHT NEW VALUE AND HENCE ITS PRINTED

// const x = () => {
//     for (var i = 0; i <= 4; i++) {
//         const t = (i) => {
//             setTimeout(() => {
//                 console.log(i);
//             }, i*1000)
//         }
//       t(i)
//     }

// }
// x();
//---------------------------------------------------------------------------------------
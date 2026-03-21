//ASYNC IS A KEYWORD USED BEFORE A FUNCTION TO CREATE AN SYNC FUNCTION


//async function x(){


//}

//AN ASYNC FUNCTION ALSWAYS RETURNS A PROMISE
//AN AYNC FUNCTION EITHER RETURNS A PROMISE OR IF IT IS RETURNING SOME VALUE WHICH IS NOT A PROMISE, THEN IT WILL WRAP THE VALUE INSIDE A PROMISE AND WILL RETURN THAT

// async function x(){

// return "MUDIT"                    //WILL WRAP THE RETURN VALUE INSIDE A PROMISE ANDWILL RETURN IT

// }


// const c=x();
// console.log(c);                    //OUTPUT:- Promise { 'MUDIT' }

// ca.then((res)=>{                  
//     console.log(res)              //OUTPUT:- MUDIT
// })

//MAIN POINT FOR ASYNC:- "IN ANY CASE IT AN ASYNC FUNCTION WILL ONLY RETURN A PROMISE, EITHER IT RETURNS A PROMISE BY DEFAULT OR IN CASE OF ANY NON PROMISE VALUE, IT WILL RETURN THE VALUE WRAPPED INSIDE A PROMISE " (IMPORTANT!!!!!)

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//USING ASYNC ALONG WITH AWAIT:-

//NOTE:- ASYNC AND AWAIT COMBO ARE USED TO HANDLE PROMISES
//AWAIT CAN ONLY BE USED INSIDE AN ASYNC FUNCTION


// const p=new Promise((res,rej)=>{
 
//     res("Promise resolved")
 
// })

// const getdata=()=>{
//     p.then((mess)=>{
//         console.log(mess)
//     })
//     console.log("hanji mudit ki hall tere")
// }
// getdata()

const id=setTimeout(() => {
    console.log("Mudit")
}, 5000)

console.log(id)

//The Promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value (From MDN DOCS)

//when 2 or more functions are dependent on each other for completion,we wall into a callback hell
//lets take example of ecommerce store:-

//  addtocartapi(cart,function(orderid)=>{
// createorderapi(orderid,function(paymentinfo)=>{
//  proceedtopayment(paymentinfo,function()=>{
//   updatewalletbalance();    
//    })    
// })  

//    })
//this shows that multiple apis are dependent on wach other and this thing is called CALLBACK HELL

//NOW TO ESCAPE FROM THIS, WE HAVE PROMISES, 
// A PROMISE HAS 3 STAGES, PENDING-FULLFILLED-REJECTED 

//WITH PROMISES OUT CODE WILL BE LIKE:-
// //addtocart(cart).then(function(orderid){
// proceedtopayment(orderid)
//}).then( )




//promisified version of settimeout

// function set(delay){
//     return new Promise((res,rej)=>{

//     setTimeout(() => {
//     res("cute")
//     },delay)
//     })
    
    
// }

// set(4000).then((function(mess){
// console.log(mess)
// }))

//promise.then() and promise.catch() always expect functions

// function log(){
//     return new Promise((res,rej)=>{
//         res("resolved")
//         rej("not resolved")
//     })
// }

// log().then((message)=>{                   // .then() receives function with the message arguement passed from the promise
//     console.log(message)
// }).catch((message)=>{
//     console.log(message);                // similarly with .catch()
    
// })




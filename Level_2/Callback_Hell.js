//CALLBACK FUNCTIONS:- FUNCTION PASSED TO ANOTHER FUNCTION IN FORM OF AN ARGUMENT
//IN SIMPLE WORDS:- KABHI FUTURE ME CHALNE WALA FUNCTION,WHICH DEPENDS ON ANOTHER FUNCTION TO BE CALLED SOMETIME

function greet(name,cb){
    console.log("hello",name)
    cb();
}

function cb(){
    console.log("welcome to the notes");
    
}

greet("mudit",cb);

const a=[10,10,10,10,15];


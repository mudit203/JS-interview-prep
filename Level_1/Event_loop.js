//JS IS A SINGLE THREADED SYNCROUNOUS LANGUAGE, IT HAS A CALL STACK
// ANYTHING WHICH COMES INSIDE THE CALL STACK IS EXECUTED IMMEDIATELY.

//GLOBAL EXECUTION CONTEXT:-
// It allocates memory for all variables and function definitions that are not inside any function (Hoisting).

// Any code that is not inside a function—like variable declarations or direct console.log statements—is executed inside this GEC.


// HOW DOES THE JS ENGINE WORK:-
//FIRST THE GLOBAL EXECUTION CONTEXT IS CREATED AND PUSHED INTO THE CALL STACK
//EVERYTHING INSIDE THE GLOBAL EXECUTION CONTEXT IS EXECUTED FIRST
//AFTER EXECUTION, THE GLOBAL EXECUTION CONTEXT IS POPPED OFF FROM THE CALL STACK
// THEN THE CALL STACK BECOMES EMPTY





// THAT IS WHY IT IS CALLED SYNCHRONOUS, WHAT WHAT IF WE WANT TO USE SOMETHING LIKE TIMERS.
//THERE ARE SOME ADDITIONAL FEATURES OF THE BROWSER WHICH GIVE ACCESS TO FEATURES LIKE THIS, THESE ARE  CALLED "WEB APIs"
//BROWSER GIVES ACCESS TO US IN THE JS ENGINE TO USE
// WEB APIs:
//SETTIMEOUT, DOM FUNCTIONALITIES, CONSOLE.LOG(),SETINTERVAL,FETCH,LOCALSTORAGE THESE ARE ALL NOT THE FEATURES OF JS, THESE ARE THE FEATURES OF THE BROWSER!!!!!
//BROWSER GIVES US THESE CAPABILITIES THROUGH A KEYWORD CALLED "WINDOW",THIS IS CALLED THE GLOBAL OBJECT


//NOW COMES THE CALLBACK QUEUE:
//CALLBACKS FROM THE SETTIMEOUT AND SETTINTERVAL AND DOM EVENTS GO IN THIS CALLBACK QUEUE, AS WE HAVE STUDIED, TO EXECUTE ANYTHING IN JS , IT HAS TO BE PUT IN THE CALL STACK, SO IN CASE 
//OF FUNCTIONS WHICH INCLUDE TIMER LIKE SETTIMEOUT, AFTER COMPLETION OF THEIR TIMER THEY CAN BE EXECUTED, BUT THEY CANT BE DIRECTLY PUT INTO THE CALL STACK, FIRST THEY ARE PUSHED INTO THE CALLBACK QUEUE
//Role: Once the browser finishes a task (e.g., the timer expires or the user clicks a button), the callback function is placed in this queue to wait for its turn.


//NOW COMES THE MICROTASK QUEUE(THE VIP QUEUE)
// ALL THE CALLBACKS FROM PROMISES (LIKE FETCH) GO INTO THIS MICROTASK QUEUE
//THIS QUEUE HAS HIGHER PRIORITY THAN CALLBACK QUEUE

// THE "EVENT LOOP" :
//EVENT LOOP IS THE FUNCTIONALITY THAT MANAGES WHICH THINGS ARE GOING TO BE EXECUTED


// The Event Loop has a very simple job. It constantly monitors two things:

//1- The Call Stack.

//2- The Queues (Microtask & Callback).

//THE MAIN LOGIC OF THE EVENT LOOP IS THIS:-
//Is the Call Stack empty? If YES, check the Microtask Queue. 
// If that is empty, check the Callback Queue. Then, push the first item from the queue into the Call Stack.
//The Event Loop will process everything in the Microtask Queue before it even looks at the Callback Queue.(HIGH PRIORITY)

//STARVATION ISSUE:-
//WE STUDIES THAT THE MICROTASK QUEUE  HAS MORE PRIORITY THAN THE CALLBACK QUEUE, BUT IF THERE ARE MANY TASKS PILED UP IN THE MICROTASK QUEUE
//THEN THE TASK INSIDE THE CALLBACK QUEUE MIGHT HAVE TO WAIT A VERY LONG TIME TO GET PUSHED INSIDE THE CALL STACK TO GET IT EXECUTED AS THE EVENT LOOP FIRST FINISHES OFF WITH THE MICROTASK QUEUE
//BEFORE MOVING ON WITH THE CALLBACK QUEUE, THIS IS CALLED STARVATION



//WALKTHROUGH WITH CODE EXAMPLE:-

// console.log("Start");

// setTimeout(function callback() {
//     console.log("Timer Done");
// }, 5000);

// console.log("End");


// console.log("Start"): Pushed to Call Stack, executed, printed, popped off.

// setTimeout:

// The function calls the Web API setTimeout.

// The browser takes the callback function and starts a timer for 5000ms in the background.

// The setTimeout function completes immediately in JS, and is popped off the stack. JS moves to the next line without waiting.

// console.log("End"): Pushed to Call Stack, executed, printed, popped off.

// The 5-second wait:

// The Call Stack is now empty (assuming the main program is done).

// The browser is still counting down the 5000ms.

// Timer Expires:

// After 5 seconds, the browser takes the callback function and pushes it into the Callback Queue.

// Event Loop Action:

// The Event Loop sees the Call Stack is empty.

// It checks the Callback Queue and finds the callback.

// It pushes callback onto the Call Stack.

// Execution: The callback runs, prints "Timer Done", and is popped off.


const x= '{"name": "John", "age": 30, "city": "New York"}';
JSON.parse(x);
console.log(x);

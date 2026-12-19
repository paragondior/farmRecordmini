const readLine = require ("readline");


const typeAndWriteTo = readLine.createInterface({
    input:process.stdin,
    output:process.stdout
})

function greet (name){
    
     console.log(`Good day ${name}`)


     showMenu();

}
 typeAndWriteTo.question("What is your name? " , greet)

 function showMenu (){
console.log( "=== Farm Record Book ===")
console.log( "1. Add expense");

console.log("2. Add sale");

console.log("3. View summary");

console.log("4. Quit");
typeAndWriteTo.question("Choose an Option: ",handleChoice)
}

function handleChoice (choice) {
    if (choice === "1"){
        console.log("Coming soon")
         showMenu()
    }
    else if (choice === "2") {
        console.log("Coming soon")
         showMenu()
    }
    else if (choice === "3") {
        console.log("Coming Soon")
         showMenu()
    }
    else if (choice === "4"){
        console.log("Goodbye")
           typeAndWriteTo.close()
    }
    else{console.log("Invalid")
         showMenu()
    }
  
}
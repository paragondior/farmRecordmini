const records = []   
function addRecord (type){
typeAndWriteTo.question("Crop Name: ", function recordCrop(crop){
    console.log(`Crop name :  ${crop} type: ${type}`)
  

   typeAndWriteTo.question( "Amount : " ,function recordAmount(amount) {
    console.log(`Amount : ${amount} `)
      
      typeAndWriteTo.question ("Note : " , function recordNote (note) {
const record ={
    type: type,
    crop: crop,
    amount : Number(amount),
    note : note
}

records.push(record)
console.log("Saved")
showMenu()
      })
}) 
}
)

}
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
       
        
         addRecord("expense")
    }
    else if (choice === "2") {
        
         addRecord("sale")
    }
    else if (choice === "3") {
        console.log(records)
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
const readLine = require ("readline");


const typeAndWriteTo = readLine.createInterface({
    input:process.stdin,
    output:process.stdout
})

function greet (name){
    
     console.log(`Good day ${name}`)


     typeAndWriteTo.close();

}
 typeAndWriteTo.question("What is your name? " , greet)
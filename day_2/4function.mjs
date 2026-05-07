//define arrow function

let fun1=()=>{
    console.log("I am a function")
}

console.log("a")
fun1//this is not right way to call function
console.log("b")
fun1() //this is right way to call function

// passing value

let info=(name,surname,ward)=>{
    console.log(name,surname,ward)
}

    info("Alok","jha",3)
    info("sushant","jha",3)

 //undefined :A variable is defined but not initialized
 //default value
 
 let info2=(name="Ram",surname="Jnk",address=3)=>{
    console.log(name,surname,address)
 }
   
  info2("Alok")

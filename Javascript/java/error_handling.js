let a = prompt("Enter the first name")
let b = prompt("Enter the Second Number")
if(isNaN(a) || isNaN(b)){
    throw SyntaxError("Sorry this is not allowed give a valid input")
}
let sum = parseInt(a) + parseInt(b)
let x =1;
try{
    console.log("The sum is ",sum*x)

}catch(error){
    console.log("Error a gya bhai")
}
finally{
    console.log("files are being closed and db connection is being closed")
}
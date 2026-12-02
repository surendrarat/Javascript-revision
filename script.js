// variable and datatypes

let a = 10;
let b = "10";

console.log(typeof a);
console.log(typeof b);
console.log(a == b);
console.log(a === b);

// check the number is positive or negative or zero
let number =264767;
if(number>0){
  console.log("positive");
  if(number%2==0){
    console.log("Number is even");
    
  }
  else{
    console.log("Number is odd");
    
  }
}

else if (number<0){
  console.log("negative");
}

else {
  console.log("0");
  
}
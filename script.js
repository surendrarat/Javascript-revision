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

// loops and function 

// for loop
for(let i=0; i<=5; i++){
  console.log(i)
}

// while loops
 i=1;
while(i<=8){
  console.log("*");
  i++;
}

// do while loops

let j=3;
do{
  console.log("%")
  j++
}while(j<=9)

  // Function 
// normal function for understand about function 
  function add(a,b){
    return a*b;
  }

  let sum =add(33,52);
  console.log(sum);

  // function expression 

  const divide = function(a,b){
    return a/b;
  }

  console.log(divide(24,4))

  // Arrow function
  const subtract =(a,b) => {
    return a-b;
  };
  console.log(subtract(33,43));

  // arrays and object
  // Array - is basically store the multiple values in one variable

  const programming=["java" , "javascript" ,"python","c" ,"c++" ];

  console.log(programming);
  console.log(programming[0]);
  console.log(programming[2]);

  // methods
  console.log(programming.length);
  programming.push(5);
  console.log(programming);

  programming.pop(5);
  console.log(programming);

  console.log(programming.shift());
  console.log(programming.unshift("C#"));
  const fin=programming.find(n=>"python");
  console.log(fin);
  
    // map - transform each item 

    let num =[3,2,4,2,44,35,2,3];
    const doubled = num.map(n => n * 2);
    console.log(doubled);

//filter is used to make te filter in our array 

    const even = num.filter(n => n % 2 === 0);
    console.log(even);

    // array method for reduce
  // reduce: combines values
const total = num.reduce((sum, n) => sum + n, 0);
console.log(total);
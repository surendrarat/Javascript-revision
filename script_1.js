// Object - it store the information in key value pair

const student ={
  name: "sura",
  age: 14,
  course : "B-tech CSE",
  skills:["C" , "javascript" ,"python"]
};

console.log(student.name);
console.log(student.age);
console.log(student.skills);

student.city="jaipur"
student.age=32;

console.log(student);

// Destructuring
const {name ,course} = student;
console.log(name)
console.log(course);

// spread operator 
const updatedStudent = {
  ...student,
  role: "Full Stack Developer"
};

console.log(updatedStudent);

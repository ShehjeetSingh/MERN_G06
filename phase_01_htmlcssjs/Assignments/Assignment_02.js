let students = [
  { id: 101, name: "Aman",  marks: 82, course: "Java"   },
  { id: 102, name: "Priya", marks: 95, course: "Python" },
  { id: 103, name: "Rahul", marks: 67, course: "Java"   },
  { id: 104, name: "Neha",  marks: 76, course: "Web"    },
  { id: 105, name: "Rohan", marks: 88, course: "Python" }
];

students.push({ id: 106, name: "Simran", marks: 91, course: "Java" });
console.log(students);   


const removedLast = students.pop();
console.log(removedLast);   


students.unshift({ id: 100, name: "Ankit", marks: 80, course: "Web" });
console.log(students);   

const removedFirst = students.shift();
console.log(removedFirst);  


const index = students.findIndex(s => s.id === 103);
students.splice(index, 1, { id: 107, name: "Karan", marks: 78, course: "Java" });
console.log(students);   


const firstThree = students.slice(0, 3);
console.log(firstThree);


students = [
  { id: 101, name: "Aman",  marks: 82, course: "Java"   },
  { id: 102, name: "Priya", marks: 95, course: "Python" },
  { id: 103, name: "Rahul", marks: 67, course: "Java"   },
  { id: 104, name: "Neha",  marks: 76, course: "Web"    },
  { id: 105, name: "Rohan", marks: 88, course: "Python" }
];


for (const s of students) {
  console.log(`${s.name} - ${s.course} - ${s.marks}`);
}

students.forEach(s => console.log(s.name));


const names = students.map(s => s.name);
console.log(names);   


const toppers = students.filter(s => s.marks >= 80);
console.log(toppers);   


const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log(`Total Marks = ${total}`);          
console.log(`Average = ${total / students.length}`); 



const asc = [...students].sort((a, b) => a.marks - b.marks);
asc.forEach(s => console.log(s.marks));   

const desc = [...students].sort((a, b) => b.marks - a.marks);
desc.forEach(s => console.log(s.marks));  


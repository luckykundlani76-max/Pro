const students = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Amit", marks: 45 },
    { id: 3, name: "Priya", marks: 78 },
    { id: 4, name: "Neha", marks: 32 },
    { id: 5, name: "Karan", marks: 90 },
    { id: 6, name: "Riya", marks: 65 }
];

const searchStudent = students.find(student => student.id === 3);
console.log(searchStudent);

const above70 = students.filter(student => student.marks > 70);

above70.forEach(student => {
    console.log(`${student.name} - ${student.marks}`);
});

const anyFailed = students.some(student => student.marks < 40);
console.log(`Any Student Failed: ${anyFailed}`);

const allPassed = students.every(student => student.marks >= 40);
console.log(`All Students Passed: ${allPassed}`);

const ranking = [...students].sort((a, b) => b.marks - a.marks);

ranking.forEach(student => {
    console.log(`${student.name} - ${student.marks}`);
});

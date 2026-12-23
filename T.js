
const students = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 45 },
    { name: "Riya", marks: 78 },
    { name: "Neha", marks: 32 },
    { name: "Karan", marks: 90 }
];

const results = students.map(student => ({
    name: student.name,
    marks: student.marks,
    status: student.marks >= 40 ? "Pass" : "Fail"
}));

results.forEach(student => {
    console.log(`Name: ${student.name}, Marks: ${student.marks}, Result: ${student.status}`);
});

const passedStudents = results.filter(student => student.status === "Pass");

passedStudents.forEach(student => {
    console.log(`${student.name} - ${student.marks}`);
});

const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);

const average = totalMarks / students.length;

console.log(`Average Marks: ${average}`);

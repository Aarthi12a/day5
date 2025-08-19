import React, { useState } from 'react';
import StudentCard from './StudentCard'; // We will create this component next
import './App.css'; // We will create this CSS file for styling

function App() {
  // Mini-Activity: "Hello, React!" inside an <h1> using JSX
  const welcomeMessage = <h1>Hello,students! Enter course</h1>;

  // 'useState' is a React Hook to manage data (state) that changes over time.
  // We start with an initial list of two students.
  const [students, setStudents] = useState([
    { id: 1, name: 'karthi', course: 'Web Development' },
    { id: 2, name: 'aarthi', course: 'Data Science' }
  ]);
  
  // State for the input fields
  const [studentName, setStudentName] = useState('');
  const [studentCourse, setStudentCourse] = useState('');

  // Function to add a new student
  const handleAddStudent = () => {
    // Basic check to make sure inputs are not empty
    if (studentName.trim() === '' || studentCourse.trim() === '') {
      alert('Please enter both name and course!');
      return;
    }

    const newStudent = {
      // Create a simple unique ID using the current time
      id: Date.now(), 
      name: studentName,
      course: studentCourse
    };

    // Update the students list with the new student
    setStudents([...students, newStudent]);

    // Clear the input fields after adding
    setStudentName('');
    setStudentCourse('');
  };

  // Function to delete a student by their ID
  const handleDeleteStudent = (idToDelete) => {
    // Create a new list that excludes the student with the matching ID
    const updatedStudents = students.filter(student => student.id !== idToDelete);
    setStudents(updatedStudents);
  };

  return (
    <div className="App">
      {welcomeMessage}

      {/* Input section to add new students */}
      <div className="input-form">
        <input 
          type="text"
          placeholder="Enter name..."
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)} 
        />
        <input
          type="text"
          placeholder="Enter course..."
          value={studentCourse}
          onChange={(e) => setStudentCourse(e.target.value)}
        />
        <button onClick={handleAddStudent}>Add me</button>
      </div>

      {/* Display the list of students */}
      <div className="student-list">
        {/* We use .map() to loop through the 'students' array */}
        {/* For each student, we create a StudentCard component */}
        {students.map(student => (
          <StudentCard 
            key={student.id} 
            id={student.id}
            name={student.name} 
            course={student.course}
            onDelete={handleDeleteStudent} // Pass the delete function as a prop
          />
        ))}
      </div>
    </div>
  );
}

export default App;
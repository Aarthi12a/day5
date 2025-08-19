import React from 'react';

// This is a functional component. It receives 'props' (properties)
// from its parent component (App.jsx).
function StudentCard(props) {
  const { id, name, course, onDelete } = props;

  // Mini-Activity: Create an alert on button click
  const handleWelcomeClick = () => {
    alert('Welcome to React!');
  };

  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>Course: {course}</p>
      
      {/* This button calls the onDelete function passed down via props */}
      {/* It passes its own 'id' up to the parent to identify which card to delete */}
      <button className="delete-btn" onClick={() => onDelete(id)}>
        Delete
      </button>

      {/* A simple button to show an alert */}
      {/* <button onClick={handleWelcomeClick}>Show Welcome</button> */}
    </div>
  );
}

export default StudentCard;
import React from 'react'

function Key() {
    let student = ["Arjun", "Devedra", "Harshita", "Loveley", "Aayushi", "Shivani", "Tanu", "Jaya"];
    let products = ["Mouse", "Keyboard", "Monitor", "CPU", "Printer", "I phone", "Sumsung"];
  return (
    <ul>
      {student.map(s => <li key={s}>{s}</li>)}
    </ul>
  )
}

export default Key

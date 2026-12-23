import React, { useState } from 'react'

function Todo() {
    let value = "";
    let todos = [
        {task: "go to study", isComplete: true, id: new Date() + 1},
        {task: "Take Class", isComplete: true, id: new Date() + 2},
        {task: "Rest API", isComplete: true, id: new Date() + 3},
    ]
    let [todo, setTodo] = useState(todos);
    function inputValue(e){
        value = e.target.value;
    }

    function addTodos(e){
        e.preventDefault();
        let newTodo = {
            task: value,
            isComplete: false,
            id: new Date(),
        }
        // todos.push(newTodo);
        setTodo([...todos, newTodo])
        value = "";
    }
  return (
    <>
      <main>
        <h1>Todo App</h1>
        <form action="" onSubmit={addTodos} >
            <input type="text" name="" id="" onChange={inputValue} />
            <button type="submit">Add</button>
        </form>
        {
            todo.map((todo, i) => {
                return (
                    <div key={i}>
                        <input type="checkbox" name="" id="" />
                        <p>{todo.task}</p>
                        <button type="button">Edit</button>
                        <button type="button">Delete</button>
                    </div>
                )
            })
        }
      </main>
    </>
  )
}

export default Todo

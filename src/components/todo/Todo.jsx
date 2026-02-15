import { useEffect, useState } from "react";
import "./Todo.css";

function Todo() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/todos")
      .then(res => res.json())
      .then(data => setTodos(data.todos));
  }, []);

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      {todos.map(item => (
        <div className="todo-card" key={item.id}>
          <p> {item.id}</p>
          <p> {item.todo}</p>
          <p> {item.completed}</p>
          <p>    {item.userId}</p>
        </div>
      ))}
    </div>
  );
}

export default Todo;

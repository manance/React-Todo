import './App.css'
import ToDo from './ToDo.jsx'
import Diary from './DiariesList'
import {useState} from 'react'

function App() {

  const [todos, setToDos] = useState([
    {'id': 1, 'task': "Iemācīties React", 'completed': false},
    {'id': 2, 'task': "Iemācīties Laravel", 'completed': true},
    {'id': 3, 'task': "Nopirkt pienu", 'completed': false},
  ]);

  const [newTask, setNewTask] = useState("");

  const [editValue, setEditValue] = useState(task);

  const diaries = [
    {'id': 1, 'title': "Krītiņi", 'body': "Es apēdu krītiņus!", 'date': "2026-13-05"},
    {'id': 2, 'title': "Brāļa dzimšanas diena", 'body': "Brālis dabuja garšīgu kūku", 'date': "2026-14-05"},
    {'id': 3, 'title': "Projekts", 'body': "Projekts ir gandrīz pabeigts", 'date': "2026-14-05"},
  ];

  function handleAdd(event) {
    event.preventDefault();
    const newToDo = {
      id: crypto.randomUUID(),
      task: newTask,
      completed: false,
    };
    setToDos([...todos, newToDo]);
    setNewTask("");
  }

  function handleDelete(id) {
    setToDos((prevToDos) => prevToDos.filter(todo => todo.id !== id));
  }

  function handleToggle(id) {
    setToDos((prevToDos) =>
      prevToDos.map((todo) => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function handleEdit(id, newTask) {
    setToDos((prevToDos) =>
      prevToDos.map((todo) => 
        todo.id === id ? {...todo, task: newTask} : todo
      )
    );
  }

  return (
    <>
      <form onSubmit={handleAdd}>
        <label>Uzdevums: 
          <input value={newTask}
                 onChange={(event) => setNewTask(event.target.value)}/>
        </label>
        <input type="submit" value="Pievienot"/>
      </form>
      <div className="todos">
        {todos.map((todo) => (
          <ToDo key={todo.id} {...todo} onDelete={handleDelete} onToggle={handleToggle} onEdit={handleEdit}/>
        ))}
      </div>
      {diaries.map((diary) => (
        <Diary key={diary.id} {...diary}/>
      ))}
    </>
  )
}

export default App

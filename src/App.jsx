import './App.css'
import ToDo from './ToDo.jsx'
import Diary from './DiariesList'
import {useEffect, useState} from 'react'

function getLocalTodos() {
  const stored = localStorage.getItem("todos");
  return stored ? JSON.parse(stored) : [];
}

function getLocalDiaries() {
  const stored = localStorage.getItem("diaries");
  return stored ? JSON.parse(stored) : [];
}

function App() {

  //ToDo
  const [todos, setToDos] = useState(getLocalTodos);

  const [newTask, setNewTask] = useState("");

  useEffect(() => {localStorage.setItem("todos", JSON.stringify(todos))}, [todos]);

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
    setToDos(prevToDos => prevToDos.filter(todo => todo.id !== id));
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

  //Diary
  const [diaries, setDiaries] = useState(getLocalDiaries);

  const[newHeading, setNewHeading] = useState('');
  const[newBody, setNewBody] = useState('');
  const[newDate, setNewDate] = useState('');

  useEffect(() => {localStorage.setItem("diaries", JSON.stringify(diaries))}, [diaries]);

  function handleDiaryAdd(event) {
    event.preventDefault();
    const newDiary = {
      id: crypto.randomUUID(),
      title: newHeading,
      body: newBody,
      date: newDate
    };
    setDiaries([...diaries, newDiary]);
    setNewHeading('');
    setNewBody('');
    setNewDate('');
  }

  function handleDiaryDelete(id){
    setDiaries(diaries => diaries.filter(diary => diary.id !== id));
  }

  function handleDiaryEdit(id, newHeading, newBody) {
    setDiaries(diaries => diaries.map(diary => diary.id === id ? { ...diary, title: newHeading, body: newBody } : diary));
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

      <div>
        <h1>Dienasgrāmata</h1>
        <form onSubmit={handleDiaryAdd}>
          <label>Nosaukums: 
            <input value={newHeading} onChange={event => setNewHeading(event.target.value)}/>
          </label>
          <label>Saturs: 
            <input vlaue={newBody} onChange={event => setNewBody(event.target.value)}/>
          </label>
          <label>Datums: 
            <input type="date" value={newDate} onChange={event => setNewDate(event.target.value)}/>
          </label>
          <input type="submit" value="Pievienot"/>
        </form>
        {diaries.map((diary) => (
          <Diary key={diary.id} {...diary} onDelete={handleDiaryDelete} onEdit={handleDiaryEdit}/>
        ))}
      </div>
    </>
  )
}

export default App

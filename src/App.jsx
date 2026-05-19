import './App.css'
import ToDo from './ToDo.jsx'
import Diary from './DiariesList'
import {useState} from 'react'

function App() {

  //ToDo
  const [todos, setToDos] = useState([
    {'id': 1, 'task': "Iemācīties React", 'completed': false},
    {'id': 2, 'task': "Iemācīties Laravel", 'completed': true},
    {'id': 3, 'task': "Nopirkt pienu", 'completed': false},
  ]);

  const [newTask, setNewTask] = useState("");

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
  const [diaries, setDiaries] = useState([
    {'id': 1, 'title': "Krītiņi", 'body': "Es apēdu krītiņus!", 'date': "2026-13-05"},
    {'id': 2, 'title': "Brāļa dzimšanas diena", 'body': "Brālis dabuja garšīgu kūku", 'date': "2026-14-05"},
    {'id': 3, 'title': "Projekts", 'body': "Projekts ir gandrīz pabeigts", 'date': "2026-14-05"},
  ]);

  const[newHeading, setNewHeading] = useState('');
  const[newBody, setNewBody] = useState('');
  const[newDate, setNewDate] = useState('');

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

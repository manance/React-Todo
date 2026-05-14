import heroImg from './assets/hero.png'
import './App.css'
import ToDo from './ToDo.jsx'
import Diary from './DiariesList'

function App() {
  const todos = [
    {'id': 1, 'task': "Iemācīties React", 'completed': false},
    {'id': 2, 'task': "Iemācīties Laravel", 'completed': true},
    {'id': 3, 'task': "Nopirkt pienu", 'completed': false},
  ];
  const diaries = [
    {'id': 1, 'title': "Krītiņi", 'body': "Es apēdu krītiņus!", 'date': "2026-13-05"},
    {'id': 2, 'title': "Brāļa dzimšanas diena", 'body': "Brālis dabuja garšīgu kūku", 'date': "2026-14-05"},
    {'id': 3, 'title': "Projekts", 'body': "Projekts ir gandrīz pabeigts", 'date': "2026-14-05"},
  ]
  return (
    <>
      {todos.map((todos) => (
         <ToDo key={todos.id} {...todos}/>
      ))}
      {diaries.map((diaries) => (
        <Diary key={diaries.id} {...diaries}/>
      ))}
    </>
  )
}

export default App

import './App.css'

function App() {

const todoList = [
  {id: 1, title: "take out the trash"},
  {id: 2, title: "schedule dentist appointment"},
  {id: 3, title: "finish assignment"},
]

  return (
    <div>
      <h1>My Todos</h1>
      <ul>
        {todoList.map(todo => <li key={todo.id}>{todo.title}</li>)}
      </ul>
    </div>
  )
}

export default App

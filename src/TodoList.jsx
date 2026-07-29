function TodoList() {

const todoList = [
  {id: 1, title: "take out the trash"},
  {id: 2, title: "schedule dentist appointment"},
  {id: 3, title: "finish assignment"},
]

  return (
    <ul>
        {todoList.map(todo => <li key={todo.id}>{todo.title}</li>)}
    </ul>
  );
}

export default TodoList;
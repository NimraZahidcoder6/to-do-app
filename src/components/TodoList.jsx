import TodoItem from './TodoItem'
import EmptyState from './EmptyState'
// display all the tasks if empty them emptystate.jsx calls
// creates one to do item for each task
function sortTodos(todos) {
  return [...todos].sort((a, b) => {
    const aHas = Boolean(a.dueDate)
    const bHas = Boolean(b.dueDate)
    if (aHas && !bHas) return -1
    if (!aHas && bHas) return 1
    if (!aHas && !bHas) return 0
    const aDate = new Date(`${a.dueDate}T${a.dueTime || '23:59'}`)
    const bDate = new Date(`${b.dueDate}T${b.dueTime || '23:59'}`)
    return aDate - bDate
  })
}

export default function TodoList({ todos, onToggle, onDelete, onEdit, hasAnyTodos }) {
  if (todos.length === 0) {
    return <EmptyState variant={hasAnyTodos ? 'no-results' : 'no-todos'} />
  }

  const sorted = sortTodos(todos)

  return (
    <ul className="flex flex-col gap-2 max-h-[28rem] overflow-y-auto scrollbar-thin pr-1 -mr-1">
      {sorted.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
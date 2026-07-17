import { useMemo, useState } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import SearchBar from './components/SearchBar'
import Filter from './components/Filter'
import { useLocalStorage } from './hooks/useLocalStorage'
import './App.css'

function todayPlus(days, hour, minute) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const date = d.toISOString().slice(0, 10)
  const time = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
  return { date, time }
}

const seed1 = todayPlus(0, 17, 0)
const seed2 = todayPlus(0, 9, 30)
const seed3 = todayPlus(2, 14, 0)

// Default sample data shown when Local Storage is empty
const SEED = [
  {
    id: crypto.randomUUID(),
    text: 'Submit project proposal',
    priority: 'high',
    completed: false,
    dueDate: seed1.date,
    dueTime: seed1.time,
  },
  {
    id: crypto.randomUUID(),
    text: 'Morning standup call',
    priority: 'medium',
    completed: true,
    dueDate: seed2.date,
    dueTime: seed2.time,
  },
  {
    id: crypto.randomUUID(),
    text: 'Review design feedback',
    priority: 'low',
    completed: false,
    dueDate: seed3.date,
    dueTime: seed3.time,
  },
  {
    id: crypto.randomUUID(),
    text: 'Read the onboarding docs',
    priority: 'low',
    completed: false,
    dueDate: '',
    dueTime: '',
  },
]

export default function App() {

  // Stores all todos in Local Storage
  const [todos, setTodos] = useLocalStorage('daybook-todos', SEED)

  // Stores search text
  const [search, setSearch] = useState('')

  // Stores selected filter (all, active, completed)
  const [filter, setFilter] = useState('all')

  // ==========================
  // CREATE OPERATION
  // Adds a new task to the todos array
  // ==========================
  function addTodo({ text, priority, dueDate, dueTime }) {
    setTodos((prev) => [
      {
        id: crypto.randomUUID(),
        text,
        priority,
        completed: false,
        dueDate,
        dueTime,
      },
      ...prev,
    ])
  }

  // ==========================
  // UPDATE OPERATION
  // Marks a task as completed/incomplete
  // Uses map() because only one task is updated
  // ==========================
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    )
  }

  // ==========================
  // DELETE OPERATION
  // Removes the selected task from the array
  // Uses filter() to exclude that task
  // ==========================
  function deleteTodo(id) {
    setTodos((prev) =>
      prev.filter((t) => t.id !== id)
    )
  }

  // ==========================
  // UPDATE OPERATION
  // Edits the selected task
  // Uses map() because only one task changes
  // ==========================
  function editTodo(id, updates) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, ...updates }
          : t
      )
    )
  }

  // ==========================
  // READ OPERATION (Filtering & Searching)
  // Reads todos and returns only those
  // matching the selected filter and search
  // ==========================
  const visibleTodos = useMemo(() => {
    return todos
      .filter((t) => {
        if (filter === 'active') return !t.completed
        if (filter === 'completed') return t.completed
        return true
      })
      .filter((t) =>
        t.text.toLowerCase().includes(search.trim().toLowerCase())
      )
  }, [todos, filter, search])

  return (
    <>
      <div className="min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-1 max-w-3xl w-full mx-auto px-5 sm:px-8 py-8 flex flex-col gap-6">

          <Dashboard todos={todos} />

          <TodoForm onAdd={addTodo} />

          <div className="flex flex-col sm:flex-row gap-2.5">
            <SearchBar value={search} onChange={setSearch} />
            <Filter current={filter} onChange={setFilter} />
          </div>

          {/* READ OPERATION
              TodoList reads every task from visibleTodos
              and displays them using TodoItem components */}
          <TodoList
            todos={visibleTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            hasAnyTodos={todos.length > 0}
          />

        </main>

        <footer className="py-6 text-center">
          <p className="font-mono text-[11px] text-ink/35 tracking-wide">
            plan it, then do it
          </p>
        </footer>

      </div>
      <SpeedInsights />
    </>
  )
}
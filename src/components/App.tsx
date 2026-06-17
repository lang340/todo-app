import { useTodos } from '../hooks/useTodos'
import { Tabs } from './Tabs'
import { TodoInput } from './TodoInput'
import { TodoList } from './TodoList'

export function App() {
  const { todos, filter, stats, addTodo, addTodos, toggleTodo, removeTodo, setFilter } = useTodos()

  return (
    <div className="container">
      <h1>✏️ 待办清单</h1>

      <Tabs currentFilter={filter} onFilterChange={setFilter} />

      <TodoInput onAdd={addTodo} onAddBatch={addTodos} />

      <TodoList todos={todos} onToggle={toggleTodo} onDelete={removeTodo} />

      {stats.total > 0 && (
        <div className="stats">
          {stats.done} / {stats.total} 已完成
        </div>
      )}
    </div>
  )
}

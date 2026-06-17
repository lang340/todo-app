import type { Todo } from '../types'
import { formatTime } from '../utils/format'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={`todo-item ${todo.done ? 'completed' : ''}`}>
      <div className="todo-checkbox" onClick={() => onToggle(todo.id)} />
      <span className="todo-text">{todo.text}</span>
      <span className="todo-time">{formatTime(todo.createdAt)}</span>
      <button className="todo-delete" onClick={() => onDelete(todo.id)}>
        ×
      </button>
    </li>
  )
}

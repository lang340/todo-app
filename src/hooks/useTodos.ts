import { useState, useEffect, useCallback } from 'react'
import type { Todo, FilterType } from '../types'

const STORAGE_KEY = 'todos'

function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      done: false,
      createdAt: Date.now(),
    }
    setTodos(prev => [newTodo, ...prev])
  }, [])

  const addTodos = useCallback((texts: string[]) => {
    const now = Date.now()
    const newTodos: Todo[] = texts.map((text, i) => ({
      id: `${now}-${i}`,
      text,
      done: false,
      createdAt: now,
    }))
    setTodos(prev => [...newTodos, ...prev])
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }, [])

  const removeTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }, [])

  const filteredTodos = todos.filter(todo => {
    if (filter === 'pending') return !todo.done
    if (filter === 'done') return todo.done
    return true
  })

  const stats = {
    total: todos.length,
    done: todos.filter(t => t.done).length,
  }

  return {
    todos: filteredTodos,
    filter,
    stats,
    addTodo,
    addTodos,
    toggleTodo,
    removeTodo,
    setFilter,
  }
}

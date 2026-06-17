import { useState, type KeyboardEvent } from 'react'
import { decomposeTask } from '../utils/ai'

interface TodoInputProps {
  onAdd: (text: string) => void
  onAddBatch: (texts: string[]) => void
}

export function TodoInput({ onAdd, onAddBatch }: TodoInputProps) {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAdd = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) handleAdd()
  }

  const handleDecompose = async () => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    setLoading(true)
    try {
      const tasks = await decomposeTask(trimmed)
      onAddBatch(tasks)
      setText('')
    } catch (err) {
      alert(err instanceof Error ? err.message : 'AI 拆解失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="input-area">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="写点什么..."
        disabled={loading}
        autoFocus
      />
      <button onClick={handleAdd} disabled={loading}>添加</button>
      <button
        className={`btn-ai ${loading ? 'loading' : ''}`}
        onClick={handleDecompose}
        disabled={loading || !text.trim()}
      >
        {loading ? '拆解中...' : 'AI 拆解'}
      </button>
    </div>
  )
}

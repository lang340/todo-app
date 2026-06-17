import type { FilterType } from '../types'

interface TabsProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '未完成' },
  { value: 'done', label: '已完成' },
]

export function Tabs({ currentFilter, onFilterChange }: TabsProps) {
  return (
    <div className="tabs">
      {filters.map(f => (
        <button
          key={f.value}
          className={`tab ${currentFilter === f.value ? 'active' : ''}`}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}

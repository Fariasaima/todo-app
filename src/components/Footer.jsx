function Footer({ activeCount, completedCount, filter, onFilterChange, onClearCompleted }) {
  if (activeCount + completedCount === 0) return null

  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> {activeCount === 1 ? 'item' : 'items'} left
      </span>
      
      <ul className="filters">
        <li>
          <a 
            className={filter === 'all' ? 'selected' : ''} 
            onClick={() => onFilterChange('all')}
          >
            All
          </a>
        </li>
        <li>
          <a 
            className={filter === 'active' ? 'selected' : ''} 
            onClick={() => onFilterChange('active')}
          >
            Active
          </a>
        </li>
        <li>
          <a 
            className={filter === 'completed' ? 'selected' : ''} 
            onClick={() => onFilterChange('completed')}
          >
            Completed
          </a>
        </li>
      </ul>
      
      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  )
}

export default Footer
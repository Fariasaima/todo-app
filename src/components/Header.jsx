import { useState } from 'react'

function Header({ onAddTodo, onToggleAll, todosLength, allCompleted }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAddTodo(input.trim())
      setInput('')
    }
  }

  return (
    <header className="header">
      <h1>TO-DOS</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="new-todo"
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
      </form>
      {todosLength > 0 && (
        <>
          <input
            id="toggle-all"
            className="toggle-all"
            type="checkbox"
            checked={allCompleted}
            onChange={onToggleAll}
          />
          <label htmlFor="toggle-all">Mark all as complete</label>
        </>
      )}
    </header>
  )
}

export default Header
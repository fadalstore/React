import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [currentTime, setCurrentTime] = useState(new Date())
  const [userName, setUserName] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }])
      setNewTodo('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleLogin = () => {
    if (userName.trim()) {
      setIsLoggedIn(true)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserName('')
    setTodos([])
    setCount(0)
  }

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <h1>🌟 Welcome to My App</h1>
        <div className="login-form">
          <input
            type="text"
            placeholder="Magacaaga gali..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          />
          <button onClick={handleLogin} disabled={!userName.trim()}>
            Soo Gal
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Ahlan wa Sahlan, {userName}! 👋</h1>
        <div className="header-info">
          <div className="time-display">
            ⏰ {currentTime.toLocaleTimeString('so-SO')}
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Ka Bax
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* Counter Section */}
        <section className="counter-section">
          <h2>📊 Counter</h2>
          <div className="counter-display">
            <button 
              onClick={() => setCount(count - 1)}
              className="counter-btn minus"
            >
              -
            </button>
            <span className="count-value">{count}</span>
            <button 
              onClick={() => setCount(count + 1)}
              className="counter-btn plus"
            >
              +
            </button>
          </div>
          <button 
            onClick={() => setCount(0)}
            className="reset-btn"
          >
            Reset
          </button>
        </section>

        {/* Todo Section */}
        <section className="todo-section">
          <h2>📝 Todo List</h2>
          <div className="todo-input">
            <input
              type="text"
              placeholder="Shaqo cusub ku dar..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            />
            <button onClick={addTodo} disabled={!newTodo.trim()}>
              Ku Dar
            </button>
          </div>
          
          <div className="todo-list">
            {todos.length === 0 ? (
              <p className="empty-state">Wali shaqo malaha 🎉</p>
            ) : (
              todos.map(todo => (
                <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className="todo-text">{todo.text}</span>
                  <button 
                    onClick={() => deleteTodo(todo.id)}
                    className="delete-btn"
                  >
                    🗑️
                  </button>
                </div>
              ))
            )}
          </div>
          
          {todos.length > 0 && (
            <div className="todo-stats">
              <p>
                Wadarta: {todos.length} | 
                Dhameystiran: {todos.filter(t => t.completed).length} | 
                Hadhsan: {todos.filter(t => !t.completed).length}
              </p>
            </div>
          )}
        </section>

        {/* Info Section */}
        <section className="info-section">
          <h2>ℹ️ Macluumaad</h2>
          <div className="info-cards">
            <div className="info-card">
              <h3>🚀 React App</h3>
              <p>Waa app-ka aad ku samaysay React + Vite</p>
            </div>
            <div className="info-card">
              <h3>🎯 Features</h3>
              <p>Counter, Todo List, Live Clock, Login System</p>
            </div>
            <div className="info-card">
              <h3>📱 Responsive</h3>
              <p>Wuxuu shaqeeyaa computer iyo mobile</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2024 My Awesome App - Made with ❤️ by {userName}</p>
      </footer>
    </div>
  )
}

export default App

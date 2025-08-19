
import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  function addTodo() {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function toggleComplete(id) {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  function clearCompleted() {
    setTodos(todos.filter(todo => !todo.completed));
  }

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div style={{ border: '2px solid #667eea', padding: '20px', margin: '20px 0', borderRadius: '10px', backgroundColor: '#f8f9ff' }}>
      <h3>📝 Liiska Hawlahaaga</h3>
      
      <div className="todo-input">
        <input
          type="text"
          placeholder="Hawl cusub geli..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          style={{ flex: 1, padding: '12px', border: '2px solid #ddd', borderRadius: '8px', fontSize: '16px' }}
        />
        <button 
          onClick={addTodo}
          disabled={!inputValue.trim()}
          style={{ 
            padding: '12px 24px', 
            backgroundColor: inputValue.trim() ? '#667eea' : '#ccc', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: inputValue.trim() ? 'pointer' : 'not-allowed' 
          }}
        >
          Ku Dar
        </button>
      </div>

      {todos.length === 0 ? (
        <div className="empty-state">
          <p>🎉 Hawl ma jirto! Hawl cusub ku dar</p>
        </div>
      ) : (
        <>
          <div className="todo-list" style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem' }}>
            {todos.map(todo => (
              <div 
                key={todo.id} 
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px',
                  border: '1px solid #eee',
                  borderRadius: '8px',
                  marginBottom: '8px',
                  backgroundColor: todo.completed ? '#f1f3f4' : 'white',
                  opacity: todo.completed ? 0.6 : 1
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  style={{ cursor: 'pointer' }}
                />
                <span 
                  className="todo-text"
                  style={{ 
                    flex: 1, 
                    textAlign: 'left',
                    textDecoration: todo.completed ? 'line-through' : 'none'
                  }}
                >
                  {todo.text}
                </span>
                <button 
                  onClick={() => deleteTodo(todo.id)}
                  className="delete-btn"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '18px',
                    padding: '4px',
                    borderRadius: '4px'
                  }}
                >
                  ❌
                </button>
              </div>
            ))}
          </div>

          <div className="todo-stats" style={{
            textAlign: 'center',
            padding: '1rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            fontSize: '14px',
            color: '#666',
            marginBottom: '1rem'
          }}>
            <p>📊 Tirada guud: {todos.length} | ✅ Dhameysay: {completedCount} | ⏳ Sugaya: {pendingCount}</p>
          </div>

          {completedCount > 0 && (
            <div style={{ textAlign: 'center' }}>
              <button 
                onClick={clearCompleted}
                className="reset-btn"
                style={{
                  padding: '10px 20px',
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Tirtir Kuwa Dhameysay ({completedCount})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default TodoList;

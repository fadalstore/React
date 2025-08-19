
import { useState, useEffect } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Load todos from localStorage when component mounts
  useEffect(() => {
    const savedTodos = localStorage.getItem('react-todos');
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos);
        setTodos(parsedTodos);
      } catch (error) {
        console.error('Error loading todos from localStorage:', error);
        localStorage.removeItem('react-todos');
      }
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('react-todos', JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toISOString()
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
      todo.id === id ? { 
        ...todo, 
        completed: !todo.completed,
        completedAt: !todo.completed ? new Date().toISOString() : null
      } : todo
    ));
  }

  function clearCompleted() {
    setTodos(todos.filter(todo => !todo.completed));
  }

  function clearAllTodos() {
    if (window.confirm('Ma hubtaa inaad tirtiri doonto dhammaan todos-yada?')) {
      setTodos([]);
      localStorage.removeItem('react-todos');
    }
  }

  function editTodo(id, newText) {
    if (newText.trim()) {
      setTodos(todos.map(todo => 
        todo.id === id ? { 
          ...todo, 
          text: newText.trim(),
          editedAt: new Date().toISOString()
        } : todo
      ));
    }
  }

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div style={{ 
      border: '2px solid #667eea', 
      padding: '20px', 
      margin: '20px 0', 
      borderRadius: '10px', 
      backgroundColor: '#f8f9ff',
      maxWidth: '800px',
      margin: '20px auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>📝 Liiska Hawlahaaga</h3>
        <div style={{ fontSize: '12px', color: '#666' }}>
          💾 Auto-saved locally
        </div>
      </div>
      
      <div className="todo-input" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Hawl cusub geli..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          style={{ 
            flex: 1, 
            padding: '12px', 
            border: '2px solid #ddd', 
            borderRadius: '8px', 
            fontSize: '16px' 
          }}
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
            cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
            transition: 'background-color 0.3s'
          }}
        >
          Ku Dar
        </button>
      </div>

      {todos.length === 0 ? (
        <div className="empty-state" style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>📝</div>
          <p>Hawl ma jirto! Hawl cusub ku dar</p>
          <small style={{ color: '#aaa' }}>Data-da waxaa lagu kaydiyaa browser-kaaga</small>
        </div>
      ) : (
        <>
          <div className="todo-list" style={{ 
            maxHeight: '400px', 
            overflowY: 'auto', 
            marginBottom: '1rem',
            border: '1px solid #eee',
            borderRadius: '8px',
            padding: '10px'
          }}>
            {todos.map((todo, index) => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                index={index}
                onToggle={toggleComplete}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </div>

          <div className="todo-stats" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '10px',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#667eea' }}>{todos.length}</div>
              <div style={{ color: '#666' }}>Guud ahaan</div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#28a745' }}>{completedCount}</div>
              <div style={{ color: '#666' }}>Dhameysay</div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#ffc107' }}>{pendingCount}</div>
              <div style={{ color: '#666' }}>Sugaya</div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#17a2b8' }}>
                {todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0}%
              </div>
              <div style={{ color: '#666' }}>Dhamaystir</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {completedCount > 0 && (
              <button 
                onClick={clearCompleted}
                style={{
                  padding: '10px 20px',
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Tirtir Kuwa Dhameysay ({completedCount})
              </button>
            )}
            
            {todos.length > 0 && (
              <button 
                onClick={clearAllTodos}
                style={{
                  padding: '10px 20px',
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Tirtir Dhammaan ({todos.length})
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// Separate TodoItem component for better organization
function TodoItem({ todo, index, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEdit() {
    if (isEditing) {
      onEdit(todo.id, editText);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  }

  function handleCancel() {
    setEditText(todo.text);
    setIsEditing(false);
  }

  const createdDate = new Date(todo.createdAt).toLocaleDateString('so-SO');
  const createdTime = new Date(todo.createdAt).toLocaleTimeString('so-SO', { hour: '2-digit', minute: '2-digit' });

  return (
    <div 
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px',
        border: '1px solid #eee',
        borderRadius: '8px',
        marginBottom: '8px',
        backgroundColor: todo.completed ? '#f1f3f4' : 'white',
        opacity: todo.completed ? 0.7 : 1,
        transition: 'all 0.3s'
      }}
    >
      <div style={{ 
        fontSize: '12px', 
        color: '#999', 
        minWidth: '20px',
        textAlign: 'center'
      }}>
        {index + 1}
      </div>
      
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{ cursor: 'pointer' }}
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') handleEdit();
            if (e.key === 'Escape') handleCancel();
          }}
          style={{ 
            flex: 1, 
            padding: '8px', 
            border: '2px solid #667eea', 
            borderRadius: '4px',
            fontSize: '14px'
          }}
          autoFocus
        />
      ) : (
        <div style={{ flex: 1 }}>
          <span 
            style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none',
              fontSize: '14px',
              display: 'block'
            }}
          >
            {todo.text}
          </span>
          <small style={{ color: '#999', fontSize: '11px' }}>
            {createdDate} {createdTime}
            {todo.editedAt && ' • Waa la beddelay'}
          </small>
        </div>
      )}
      
      <div style={{ display: 'flex', gap: '5px' }}>
        {isEditing ? (
          <>
            <button 
              onClick={handleEdit}
              style={{
                background: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 8px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              ✓
            </button>
            <button 
              onClick={handleCancel}
              style={{
                background: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 8px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={handleEdit}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
                padding: '4px',
                borderRadius: '4px'
              }}
              title="Bedel"
            >
              ✏️
            </button>
            <button 
              onClick={() => onDelete(todo.id)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
                padding: '4px',
                borderRadius: '4px'
              }}
              title="Tirtir"
            >
              ❌
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoList;

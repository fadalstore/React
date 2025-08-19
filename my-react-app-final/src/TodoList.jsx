import { useState, useEffect } from 'react';

const CATEGORIES = [
  { id: 'work', name: 'Shaqo', color: '#667eea', emoji: '💼' },
  { id: 'personal', name: 'Shakhsi', color: '#f093fb', emoji: '🏠' },
  { id: 'study', name: 'Waxbarasho', color: '#4facfe', emoji: '📚' },
  { id: 'health', name: 'Caafimaad', color: '#43e97b', emoji: '💚' },
  { id: 'other', name: 'Kale', color: '#fad0c4', emoji: '📝' }
];

const PRIORITIES = [
  { id: 'low', name: 'Hoose', color: '#28a745', emoji: '🟢' },
  { id: 'medium', name: 'Dhexe', color: '#ffc107', emoji: '🟡' },
  { id: 'high', name: 'Sare', color: '#dc3545', emoji: '🔴' }
];

const TASK_TEMPLATES = [
  { id: 'daily', name: 'Hawlaha Maalinlaha', tasks: ['☀️ Subax tooso', '💧 Biyo cab', '🏃‍♂️ Jimicsi samee', '📚 Wax akhriso'] },
  { id: 'work', name: 'Hawlaha Shaqada', tasks: ['📧 Email-ada eeg', '📝 Report samee', '📞 Client la hadal', '📊 Data update gareey'] },
  { id: 'study', name: 'Hawlaha Waxbarashada', tasks: ['📖 Buug akhriso', '✍️ Notes qor', '💻 Online course daawo', '🧠 Test samee'] },
  { id: 'health', name: 'Hawlaha Caafimaadka', tasks: ['🚶‍♀️ Socod samee', '🥗 Cunto caafimaad leh cun', '😴 8 saacadood hurdo', '🧘‍♀️ Meditation samee'] },
  { id: 'ai', name: 'AI Smart Suggestions', tasks: [] }
];

// AI Smart Categorization
const SMART_KEYWORDS = {
  work: ['meeting', 'shaqo', 'email', 'report', 'client', 'project', 'deadline', 'conference'],
  study: ['study', 'waxbarasho', 'exam', 'homework', 'research', 'book', 'course', 'learn'],
  health: ['exercise', 'jimicsi', 'doctor', 'medicine', 'workout', 'diet', 'sleep', 'meditation'],
  personal: ['family', 'friend', 'shopping', 'home', 'clean', 'cook', 'birthday', 'vacation']
};

// AI Task Suggestions based on time and productivity patterns
const AI_SUGGESTIONS = {
  morning: ['☀️ Subax tooso si wakhti ah', '🧘‍♀️ 10 daqiiqo meditation', '📝 Maanta ujeedadaada qoro'],
  afternoon: ['☕ Coffee break qaado', '📊 Shaqada progress-ka eeg', '🚶‍♀️ 15 daqiiqo socod'],
  evening: ['📚 Wax cusub akhriso', '👨‍👩‍👧‍👦 Family time', '🌅 Berri ujeedadaada samee'],
  productivity_low: ['🎯 Hawl yar oo fudud bilow', '⏰ 25 daqiiqo focus session', '🎵 Muusik dhageyso'],
  productivity_high: ['🚀 Hawlaha muhiimka ah samee', '📈 Mashruuc weyn ka shaqee', '🎯 Challenge cusub qaado']
};

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('personal');
  const [selectedPriority, setSelectedPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('created');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTimers, setActiveTimers] = useState({});
  const [showTemplates, setShowTemplates] = useState(false);
  const [timeSpent, setTimeSpent] = useState({});
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [aiInsights, setAiInsights] = useState({});
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);

  // Initialize voice recognition
  useEffect(() => {
    setVoiceSupported('webkitSpeechRecognition' in window || 'SpeechRecognition' in window);
  }, []);

  function startVoiceInput() {
    if (!voiceSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'so-SO'; // Somali language
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      processVoiceCommand(transcript);
    };

    recognition.onerror = (event) => {
      console.error('Voice recognition error:', event.error);
      setIsListening(false);
      
      // Show user-friendly error message
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        alert('🎤 Microphone permission ma la siin. Browser settings ka enable gareey microphone permission.');
      } else if (event.error === 'no-speech') {
        alert('🔇 Cod la maqal. Fadlan mar kale isku day.');
      } else {
        alert('🤖 Voice recognition qalad ayaa dhacay. Internet connection-kaaga eeg.');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }

  function processVoiceCommand(command) {
    // Simple voice command processing
    if (command.includes('ku dar') || command.includes('add')) {
      const taskText = command.replace(/ku dar|add/gi, '').trim();
      if (taskText) {
        setInputValue(taskText);
        setSelectedCategory(smartCategorize(taskText));
        showNotification('🎤 Voice command received', `Task "${taskText}" waa la geliyay`);
      }
    } else if (command.includes('dhammaan') || command.includes('all done')) {
      // Mark all as completed
      setTodos(prev => prev.map(todo => ({ ...todo, completed: true, completedAt: new Date().toISOString() })));
      showNotification('🎉 All tasks completed!', 'Dhammaan hawlahaaga waa la dhameeyay');
    } else {
      // Default: add as new task
      setInputValue(command);
      setSelectedCategory(smartCategorize(command));
      showNotification('🎤 Voice input', `"${command}" waa la geliyay`);
    }
  }

  // Initialize notifications and service worker
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('SW registered: ', registration);
        })
        .catch(registrationError => {
          console.log('SW registration failed: ', registrationError);
        });
    }

    // Check notification permission
    if ('Notification' in window) {
      setNotificationsEnabled(Notification.permission === 'granted');
    }
  }, []);

  // Request notification permission
  function requestNotificationPermission() {
    if ('Notification' in window) {
      if (Notification.permission === 'denied') {
        alert('⚠️ Notifications waa la diiday. Browser settings ka enable gareey notifications si aad u hesho alerts.');
        return;
      }
      
      Notification.requestPermission().then(permission => {
        setNotificationsEnabled(permission === 'granted');
        if (permission === 'granted') {
          showNotification('🎉 Notifications enabled!', 'Waxaad ogaan doontaa markii hawlahaaga ay dhamaadaan');
        } else if (permission === 'denied') {
          alert('❌ Notifications permission la diiday. Browser settings ka badal.');
        }
      });
    } else {
      alert('❌ Browser-kaagu ma taageero notifications. Modern browser isticmaal.');
    }
  }

  // Show notification
  function showNotification(title, body, options = {}) {
    if (notificationsEnabled && 'Notification' in window) {
      new Notification(title, {
        body,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        ...options
      });
    }
  }

  // Check for due tasks and send notifications
  useEffect(() => {
    const checkDueTasks = () => {
      const now = new Date();
      const dueSoon = todos.filter(todo => {
        if (!todo.dueDate || todo.completed) return false;
        const dueDate = new Date(todo.dueDate);
        const timeDiff = dueDate.getTime() - now.getTime();
        const hoursDiff = timeDiff / (1000 * 3600);
        return hoursDiff <= 24 && hoursDiff > 0; // Due within 24 hours
      });

      dueSoon.forEach(todo => {
        const category = CATEGORIES.find(cat => cat.id === todo.category);
        showNotification(
          `⏰ Hawl u dhow dhamaadka: ${todo.text}`,
          `Qaybta: ${category?.name} | Due: ${new Date(todo.dueDate).toLocaleDateString()}`,
          { tag: `due-${todo.id}` }
        );
      });
    };

    const interval = setInterval(checkDueTasks, 60000 * 60); // Check every hour
    return () => clearInterval(interval);
  }, [todos, notificationsEnabled]);

  // AI Smart Categorization
  function smartCategorize(text) {
    const lowerText = text.toLowerCase();
    for (const [category, keywords] of Object.entries(SMART_KEYWORDS)) {
      if (keywords.some(keyword => lowerText.includes(keyword))) {
        return category;
      }
    }
    return 'personal'; // default
  }

  // Generate AI suggestions based on current time and productivity
  function generateAiSuggestions() {
    const now = new Date();
    const hour = now.getHours();
    const recentCompletions = todos.filter(todo => 
      todo.completed && todo.completedAt && 
      new Date(todo.completedAt) > new Date(Date.now() - 60 * 60 * 1000) // last hour
    ).length;

    let suggestions = [];
    
    if (hour >= 6 && hour < 12) {
      suggestions.push(...AI_SUGGESTIONS.morning);
    } else if (hour >= 12 && hour < 18) {
      suggestions.push(...AI_SUGGESTIONS.afternoon);
    } else {
      suggestions.push(...AI_SUGGESTIONS.evening);
    }

    // Add productivity-based suggestions
    if (recentCompletions >= 3) {
      suggestions.push(...AI_SUGGESTIONS.productivity_high);
    } else {
      suggestions.push(...AI_SUGGESTIONS.productivity_low);
    }

    return suggestions.slice(0, 5); // limit to 5 suggestions
  }

  // Generate AI insights
  function generateAiInsights() {
    const now = new Date();
    const today = now.toDateString();
    const todayTasks = todos.filter(todo => 
      new Date(todo.createdAt).toDateString() === today
    );
    
    const insights = {
      bestTime: getMostProductiveTime(),
      categoryDistribution: getCategoryDistribution(),
      streakDays: getCompletionStreak(),
      timeSpentToday: getTotalTimeSpentToday(),
      recommendation: getPersonalizedRecommendation()
    };
    
    return insights;
  }

  function getMostProductiveTime() {
    const completedTasks = todos.filter(todo => todo.completed && todo.completedAt);
    const hourCounts = {};
    
    completedTasks.forEach(todo => {
      const hour = new Date(todo.completedAt).getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });
    
    const bestHour = Object.entries(hourCounts).reduce((a, b) => hourCounts[a[0]] > hourCounts[b[0]] ? a : b, [0, 0]);
    return `${bestHour[0]}:00 - ${parseInt(bestHour[0]) + 1}:00`;
  }

  function getCategoryDistribution() {
    const categoryStats = {};
    todos.forEach(todo => {
      categoryStats[todo.category] = (categoryStats[todo.category] || 0) + 1;
    });
    return categoryStats;
  }

  function getCompletionStreak() {
    // Simple streak calculation - days with at least one completed task
    let streak = 0;
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toDateString();
      
      const hasCompleted = todos.some(todo => 
        todo.completed && todo.completedAt && 
        new Date(todo.completedAt).toDateString() === dateStr
      );
      
      if (hasCompleted) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  }

  function getTotalTimeSpentToday() {
    const today = new Date().toDateString();
    return Object.values(timeSpent).reduce((total, time) => total + time, 0);
  }

  function getPersonalizedRecommendation() {
    const pendingHigh = todos.filter(todo => !todo.completed && todo.priority === 'high').length;
    const overdue = todos.filter(todo => 
      todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed
    ).length;

    if (overdue > 0) {
      return `Waxaad leedahay ${overdue} hawl oo dhaafay. Bilow kuwa ugu muhiimsan!`;
    } else if (pendingHigh > 0) {
      return `${pendingHigh} hawl oo muhiim ah ayaa sugaya. Focus ku samee!`;
    } else {
      return 'Waxaad si fiican u socotaa! Hawl cusub ku dar ama nasasho qaado.';
    }
  }

  // Multiple backup strategies for data persistence
  const STORAGE_KEYS = {
    todos: 'react-todos',
    backup1: 'react-todos-backup-1',
    backup2: 'react-todos-backup-2',
    lastSave: 'react-todos-last-save'
  };

  // Load todos from localStorage with multiple fallbacks
  useEffect(() => {
    const loadTodosFromStorage = () => {
      // Try main storage first
      try {
        const savedTodos = localStorage.getItem(STORAGE_KEYS.todos);
        if (savedTodos) {
          const parsedTodos = JSON.parse(savedTodos);
          setTodos(parsedTodos);
          console.log('✅ Todos loaded from main storage');
          return;
        }
      } catch (error) {
        console.warn('Main storage corrupted, trying backup 1...');
      }

      // Try backup 1
      try {
        const backup1 = localStorage.getItem(STORAGE_KEYS.backup1);
        if (backup1) {
          const parsedTodos = JSON.parse(backup1);
          setTodos(parsedTodos);
          console.log('✅ Todos loaded from backup 1');
          return;
        }
      } catch (error) {
        console.warn('Backup 1 corrupted, trying backup 2...');
      }

      // Try backup 2
      try {
        const backup2 = localStorage.getItem(STORAGE_KEYS.backup2);
        if (backup2) {
          const parsedTodos = JSON.parse(backup2);
          setTodos(parsedTodos);
          console.log('✅ Todos loaded from backup 2');
          return;
        }
      } catch (error) {
        console.warn('All storage corrupted, starting fresh');
      }

      console.log('📝 Starting with empty todos list');
    };

    loadTodosFromStorage();
  }, []);

  // Advanced save with rotating backups
  useEffect(() => {
    if (todos.length >= 0) { // Save even empty array
      try {
        const todosData = JSON.stringify(todos);
        const timestamp = new Date().toISOString();
        
        // Rotate backups: backup1 -> backup2, main -> backup1, new -> main
        const currentMain = localStorage.getItem(STORAGE_KEYS.todos);
        const currentBackup1 = localStorage.getItem(STORAGE_KEYS.backup1);
        
        if (currentBackup1) {
          localStorage.setItem(STORAGE_KEYS.backup2, currentBackup1);
        }
        if (currentMain) {
          localStorage.setItem(STORAGE_KEYS.backup1, currentMain);
        }
        
        // Save new data as main
        localStorage.setItem(STORAGE_KEYS.todos, todosData);
        localStorage.setItem(STORAGE_KEYS.lastSave, timestamp);
        
        console.log('💾 Data saved with rotating backups at', timestamp);
      } catch (error) {
        console.error('❌ Error saving todos:', error);
        showNotification('⚠️ Qalad dhacay', 'Data-ka ma la kaydin karin. Local storage wuu buuxsamay.');
      }
    }
  }, [todos]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Timer functionality
  useEffect(() => {
    const intervals = {};
    Object.keys(activeTimers).forEach(todoId => {
      if (activeTimers[todoId]) {
        intervals[todoId] = setInterval(() => {
          setTimeSpent(prev => ({
            ...prev,
            [todoId]: (prev[todoId] || 0) + 1
          }));
        }, 1000);
      }
    });

    return () => {
      Object.values(intervals).forEach(interval => clearInterval(interval));
    };
  }, [activeTimers]);

  function startTimer(todoId) {
    setActiveTimers(prev => ({ ...prev, [todoId]: true }));
  }

  function stopTimer(todoId) {
    setActiveTimers(prev => ({ ...prev, [todoId]: false }));
  }

  function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  function addTasksFromTemplate(templateId) {
    const template = TASK_TEMPLATES.find(t => t.id === templateId);
    if (template) {
      const newTodos = template.tasks.map(task => ({
        id: Date.now() + Math.random(),
        text: task,
        completed: false,
        category: templateId === 'work' ? 'work' : templateId === 'study' ? 'study' : templateId === 'health' ? 'health' : 'personal',
        priority: 'medium',
        dueDate: null,
        createdAt: new Date().toISOString()
      }));
      setTodos([...todos, ...newTodos]);
      setShowTemplates(false);
    }
  }

  function addTodo() {
    if (inputValue.trim()) {
      const smartCategory = smartCategorize(inputValue.trim());
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        category: selectedCategory === 'personal' ? smartCategory : selectedCategory, // Use AI if default
        priority: selectedPriority,
        dueDate: dueDate || null,
        createdAt: new Date().toISOString(),
        aiSuggested: smartCategory !== selectedCategory
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
      setDueDate('');
      
      // Show AI suggestion notification
      if (smartCategory !== selectedCategory && selectedCategory === 'personal') {
        const categoryName = CATEGORIES.find(c => c.id === smartCategory)?.name;
        setTimeout(() => {
          if (window.confirm(`🤖 AI wuxuu ku talo bixiyay in hawlani ku dar: "${categoryName}". Ma rabtaa inaad isbedelto?`)) {
            setTodos(prev => prev.map(todo => 
              todo.id === newTodo.id ? { ...todo, category: smartCategory } : todo
            ));
          }
        }, 500);
      }
    }
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function toggleComplete(id) {
    const todo = todos.find(t => t.id === id);
    if (todo && !todo.completed) {
      // Show completion notification
      showNotification(
        '🎉 Hawl la dhameeyay!',
        `"${todo.text}" waa la dhameeyay. Waxaad sameysay ${completedCount + 1}/${todos.length} hawl.`
      );
    }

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

  // Advanced export with metadata
  function exportTodos() {
    const exportData = {
      todos: todos,
      metadata: {
        exportDate: new Date().toISOString(),
        totalTodos: todos.length,
        completedTodos: todos.filter(t => t.completed).length,
        categories: [...new Set(todos.map(t => t.category))],
        appVersion: '2.0',
        lastSave: localStorage.getItem(STORAGE_KEYS.lastSave)
      }
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `todos-full-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    showNotification('📥 Export Completed', `${todos.length} todos waa la backup garay`);
  }

  // Data recovery functions
  function recoverFromBackup(backupLevel) {
    const backupKey = backupLevel === 1 ? STORAGE_KEYS.backup1 : STORAGE_KEYS.backup2;
    try {
      const backupData = localStorage.getItem(backupKey);
      if (backupData) {
        const parsedTodos = JSON.parse(backupData);
        if (window.confirm(`Ma rabaa inaad soo celiso ${parsedTodos.length} todos from backup ${backupLevel}?`)) {
          setTodos(parsedTodos);
          showNotification('🔄 Recovery Successful', `Data waa la soo celiyay backup ${backupLevel} ka`);
        }
      } else {
        alert(`❌ Backup ${backupLevel} ma jiro`);
      }
    } catch (error) {
      alert(`❌ Backup ${backupLevel} waa corrupted`);
    }
  }

  // Clear all storage
  function clearAllStorage() {
    if (window.confirm('⚠️ DIGNIIN: Tani waxay tirtiri doontaa DHAMMAAN data-ka including backups. Ma hubtaa?')) {
      if (window.confirm('🚨 LAST WARNING: All data will be PERMANENTLY deleted. Continue?')) {
        Object.values(STORAGE_KEYS).forEach(key => {
          localStorage.removeItem(key);
        });
        setTodos([]);
        showNotification('🗑️ Storage Cleared', 'Dhammaan data-ka waa la tirtiray');
      }
    }
  }

  // Storage health check
  function checkStorageHealth() {
    const healthReport = {
      mainStorage: !!localStorage.getItem(STORAGE_KEYS.todos),
      backup1: !!localStorage.getItem(STORAGE_KEYS.backup1),
      backup2: !!localStorage.getItem(STORAGE_KEYS.backup2),
      lastSave: localStorage.getItem(STORAGE_KEYS.lastSave),
      storageUsed: JSON.stringify(localStorage).length,
      storageLimit: 5242880 // ~5MB typical limit
    };

    console.log('💊 Storage Health Report:', healthReport);
    
    const usagePercent = (healthReport.storageUsed / healthReport.storageLimit * 100).toFixed(1);
    
    alert(`💊 Storage Health Report:
    
✅ Main Storage: ${healthReport.mainStorage ? 'OK' : 'Missing'}
✅ Backup 1: ${healthReport.backup1 ? 'OK' : 'Missing'}  
✅ Backup 2: ${healthReport.backup2 ? 'OK' : 'Missing'}
📅 Last Save: ${healthReport.lastSave || 'Never'}
💾 Storage Used: ${usagePercent}% (${(healthReport.storageUsed/1024).toFixed(1)}KB)

${usagePercent > 80 ? '⚠️ Storage fadhi ku dirir ah!' : '✅ Storage caafimaad qaba'}`);
  }

  // Enhanced import with metadata support
  function importTodos(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target.result);
          
          // Check if it's new format with metadata
          let todosToImport = [];
          let metadata = null;
          
          if (importedData.todos && Array.isArray(importedData.todos)) {
            // New format with metadata
            todosToImport = importedData.todos;
            metadata = importedData.metadata;
          } else if (Array.isArray(importedData)) {
            // Old format - direct array
            todosToImport = importedData;
          } else {
            alert('❌ File format ma aha mid la aqoonsado. Fadlan dooro valid todos backup file.');
            return;
          }

          // Validate todos structure
          const validTodos = todosToImport.filter(todo => 
            todo && typeof todo === 'object' && todo.text && typeof todo.text === 'string'
          );

          if (validTodos.length === 0) {
            alert('❌ File-kan valid todos ma leh.');
            return;
          }

          const metadataInfo = metadata ? `
📊 Backup Info:
• Export Date: ${new Date(metadata.exportDate).toLocaleDateString()}
• Original Total: ${metadata.totalTodos}
• Original Completed: ${metadata.completedTodos}
• App Version: ${metadata.appVersion || 'Unknown'}` : '';

          if (window.confirm(`🔄 Import Details:
${metadataInfo}

Valid Todos Found: ${validTodos.length}
Current Todos: ${todos.length}

Ma rabaa inaad import gareeyso? Tani waxay ku dari doontaa todos-yaada jira.`)) {
            
            // Add import timestamp to each todo
            const todosWithImportFlag = validTodos.map(todo => ({
              ...todo,
              imported: true,
              importedAt: new Date().toISOString()
            }));
            
            setTodos([...todos, ...todosWithImportFlag]);
            showNotification('📤 Import Successful', `${validTodos.length} todos waa la import garay`);
          }
        } catch (error) {
          console.error('Import error:', error);
          alert('❌ Qalad ayaa dhacay file-ka import gareynta. File-ku waa corrupted ama format-ku waa wrong.');
        }
      };
      reader.readAsText(file);
    }
    event.target.value = '';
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

  // Filter and sort todos
  const filteredTodos = todos
    .filter(todo => {
      const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || todo.category === filterCategory;
      const matchesPriority = filterPriority === 'all' || todo.priority === filterPriority;
      return matchesSearch && matchesCategory && matchesPriority;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;
  const overdueCount = todos.filter(todo => 
    todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed
  ).length;

  // Advanced Statistics
  const todayCompleted = todos.filter(todo => 
    todo.completed && todo.completedAt && 
    new Date(todo.completedAt).toDateString() === new Date().toDateString()
  ).length;
  
  const weeklyCompleted = todos.filter(todo => {
    if (!todo.completed || !todo.completedAt) return false;
    const completedDate = new Date(todo.completedAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return completedDate >= weekAgo;
  }).length;

  const highPriorityPending = todos.filter(todo => 
    !todo.completed && todo.priority === 'high'
  ).length;

  const avgCompletionTime = todos.filter(todo => todo.completed && todo.completedAt && todo.createdAt)
    .map(todo => {
      try {
        const created = new Date(todo.createdAt);
        const completed = new Date(todo.completedAt);
        return (completed - created) / (1000 * 60 * 60 * 24); // days
      } catch (error) {
        return 0;
      }
    })
    .reduce((acc, days, _, arr) => arr.length > 0 ? acc + days / arr.length : 0, 0);

  return (
    <div style={{ 
      border: `2px solid ${isDarkMode ? '#667eea' : '#667eea'}`, 
      padding: '20px', 
      margin: '20px auto', 
      borderRadius: '10px', 
      backgroundColor: isDarkMode ? '#1e1e1e' : '#f8f9ff',
      color: isDarkMode ? '#ffffff' : '#000000',
      maxWidth: '900px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>📝 Liiska Hawlahaaga</h3>
        <button onClick={toggleDarkMode} style={{
          padding: '8px 16px',
          backgroundColor: isDarkMode ? '#ffffff' : '#667eea',
          color: isDarkMode ? '#000000' : 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>
          {isDarkMode ? '☀️ Day Mode' : '🌙 Dark Mode'}
        </button>
      </div>
      <div style={{ fontSize: '12px', color: isDarkMode ? '#aaa' : '#666' }}>
        💾 Auto-saved locally
      </div>

      {/* Add Todo Form */}
      <div style={{ 
        backgroundColor: isDarkMode ? '#2a2a2a' : 'white', 
        padding: '20px', 
        borderRadius: '10px', 
        marginBottom: '20px',
        border: `1px solid ${isDarkMode ? '#555' : '#eee'}`
      }}>
        <h4>Hawl Cusub Ku Dar</h4>

        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="Hawl cusub geli..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            style={{ 
              width: '100%', 
              padding: '12px', 
              border: `2px solid ${isDarkMode ? '#555' : '#ddd'}`, 
              borderRadius: '8px', 
              fontSize: '16px',
              marginBottom: '10px',
              backgroundColor: isDarkMode ? '#333' : 'white',
              color: isDarkMode ? '#fff' : '#000'
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>Qaybta:</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: `1px solid ${isDarkMode ? '#555' : '#ddd'}`, 
                borderRadius: '6px',
                backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
                color: isDarkMode ? '#ffffff' : '#000000'
              }}
            >
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.emoji} {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>Muhiimada:</label>
            <select 
              value={selectedPriority} 
              onChange={(e) => setSelectedPriority(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: `1px solid ${isDarkMode ? '#555' : '#ddd'}`, 
                borderRadius: '6px',
                backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
                color: isDarkMode ? '#ffffff' : '#000000'
              }}
            >
              {PRIORITIES.map(priority => (
                <option key={priority.id} value={priority.id}>
                  {priority.emoji} {priority.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>Taariikh Dhamaad:</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: `1px solid ${isDarkMode ? '#555' : '#ddd'}`, 
                borderRadius: '6px',
                backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
                color: isDarkMode ? '#ffffff' : '#000000'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={addTodo}
            disabled={!inputValue.trim()}
            style={{ 
              flex: 1,
              padding: '12px 24px', 
              backgroundColor: inputValue.trim() ? (isDarkMode ? '#667eea' : '#667eea') : (isDarkMode ? '#444' : '#ccc'), 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            ➕ Ku Dar Hawlaha
          </button>
          
          <button 
            onClick={() => setShowTemplates(!showTemplates)}
            style={{ 
              padding: '12px 20px', 
              backgroundColor: '#17a2b8', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            📋 Templates
          </button>
          
          <button 
            onClick={() => setShowAiPanel(!showAiPanel)}
            style={{ 
              padding: '12px 20px', 
              backgroundColor: '#4facfe', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            🤖 AI Assistant
          </button>

          {voiceSupported && (
            <button 
              onClick={startVoiceInput}
              disabled={isListening}
              style={{ 
                padding: '12px 20px', 
                backgroundColor: isListening ? '#dc3545' : '#28a745', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                cursor: isListening ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              {isListening ? '🎤 Dhagaysan...' : '🎤 Voice Input'}
            </button>
          )}
        </div>
      </div>

      {/* AI Smart Panel */}
      {showAiPanel && (
        <div style={{
          backgroundColor: isDarkMode ? '#2a2a2a' : '#f0f8ff',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: `2px solid ${isDarkMode ? '#4facfe' : '#4facfe'}`
        }}>
          <h4 style={{ textAlign: 'center', marginBottom: '15px', color: '#4facfe' }}>
            🤖 AI Smart Assistant
          </h4>
          
          {/* AI Suggestions */}
          <div style={{ marginBottom: '20px' }}>
            <h5 style={{ color: isDarkMode ? '#fff' : '#333', marginBottom: '10px' }}>
              💡 Smart Suggestions
            </h5>
            <div style={{ display: 'grid', gap: '10px' }}>
              {generateAiSuggestions().map((suggestion, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px',
                  backgroundColor: isDarkMode ? '#1e1e1e' : 'white',
                  borderRadius: '8px',
                  border: `1px solid ${isDarkMode ? '#555' : '#eee'}`
                }}>
                  <span style={{ color: isDarkMode ? '#ccc' : '#666', fontSize: '14px' }}>
                    {suggestion}
                  </span>
                  <button
                    onClick={() => {
                      setInputValue(suggestion);
                      setSelectedCategory(smartCategorize(suggestion));
                    }}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#4facfe',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    ➕ Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div style={{ marginBottom: '15px' }}>
            <h5 style={{ color: isDarkMode ? '#fff' : '#333', marginBottom: '10px' }}>
              📊 AI Insights
            </h5>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '15px'
            }}>
              <div style={{
                backgroundColor: isDarkMode ? '#1e3a8a' : '#dbeafe',
                padding: '15px',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#3b82f6' }}>
                  {getMostProductiveTime()}
                </div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#bbb' : '#666' }}>
                  Waqtigaaga ugu wanaagsan
                </div>
              </div>
              
              <div style={{
                backgroundColor: isDarkMode ? '#166534' : '#dcfce7',
                padding: '15px',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#22c55e' }}>
                  {getCompletionStreak()} maalmood
                </div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#bbb' : '#666' }}>
                  Completion Streak
                </div>
              </div>
              
              <div style={{
                backgroundColor: isDarkMode ? '#7c2d12' : '#fed7aa',
                padding: '15px',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#ea580c' }}>
                  {formatTime(getTotalTimeSpentToday())}
                </div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#bbb' : '#666' }}>
                  Maanta Waqti La Qaatay
                </div>
              </div>
            </div>
          </div>

          {/* AI Recommendation */}
          <div style={{
            backgroundColor: isDarkMode ? '#1e1e1e' : 'white',
            padding: '15px',
            borderRadius: '8px',
            border: `1px solid ${isDarkMode ? '#555' : '#eee'}`,
            marginBottom: '15px'
          }}>
            <h6 style={{ color: '#4facfe', marginBottom: '8px' }}>🎯 Personalized Recommendation</h6>
            <p style={{ 
              color: isDarkMode ? '#ccc' : '#666', 
              fontSize: '14px', 
              margin: 0,
              lineHeight: '1.4'
            }}>
              {getPersonalizedRecommendation()}
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => setShowAiPanel(false)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              ✕ Xir AI Panel
            </button>
          </div>
        </div>
      )}

      {/* Task Templates */}
      {showTemplates && (
        <div style={{
          backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: `2px solid ${isDarkMode ? '#667eea' : '#667eea'}`
        }}>
          <h4 style={{ textAlign: 'center', marginBottom: '15px', color: '#667eea' }}>
            📋 Hawlaha Templates
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
            {TASK_TEMPLATES.map(template => (
              <div key={template.id} style={{
                backgroundColor: isDarkMode ? '#1e1e1e' : '#f8f9ff',
                padding: '15px',
                borderRadius: '8px',
                border: `1px solid ${isDarkMode ? '#555' : '#eee'}`
              }}>
                <h5 style={{ marginBottom: '10px', color: isDarkMode ? '#fff' : '#333' }}>{template.name}</h5>
                <ul style={{ fontSize: '13px', marginBottom: '15px', paddingLeft: '20px' }}>
                  {template.tasks.map((task, index) => (
                    <li key={index} style={{ color: isDarkMode ? '#ccc' : '#666', marginBottom: '5px' }}>{task}</li>
                  ))}
                </ul>
                <button
                  onClick={() => addTasksFromTemplate(template.id)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  ➕ Ku Dar Template
                </button>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '15px' }}>
            <button
              onClick={() => setShowTemplates(false)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              ✕ Xir Templates
            </button>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div style={{ 
        backgroundColor: isDarkMode ? '#2a2a2a' : 'white', 
        padding: '15px', 
        borderRadius: '8px', 
        marginBottom: '20px',
        border: `1px solid ${isDarkMode ? '#555' : '#eee'}`
      }}>
        <h4>🔍 Raadin & Filter</h4>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
          <input
            type="text"
            placeholder="Raadi hawlaha..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              padding: '8px', 
              border: `1px solid ${isDarkMode ? '#555' : '#ddd'}`, 
              borderRadius: '6px',
              backgroundColor: isDarkMode ? '#333' : 'white',
              color: isDarkMode ? '#fff' : '#000'
            }}
          />

          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{ 
              padding: '8px', 
              border: `1px solid ${isDarkMode ? '#555' : '#ddd'}`, 
              borderRadius: '6px',
              backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
              color: isDarkMode ? '#ffffff' : '#000000'
            }}
          >
            <option value="all">Dhammaan Qaybaha</option>
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.emoji} {cat.name}</option>
            ))}
          </select>

          <select 
            value={filterPriority} 
            onChange={(e) => setFilterPriority(e.target.value)}
            style={{ 
              padding: '8px', 
              border: `1px solid ${isDarkMode ? '#555' : '#ddd'}`, 
              borderRadius: '6px',
              backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
              color: isDarkMode ? '#ffffff' : '#000000'
            }}
          >
            <option value="all">Dhammaan Muhiimadaha</option>
            {PRIORITIES.map(priority => (
              <option key={priority.id} value={priority.id}>{priority.emoji} {priority.name}</option>
            ))}
          </select>

          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{ 
              padding: '8px', 
              border: `1px solid ${isDarkMode ? '#555' : '#ddd'}`, 
              borderRadius: '6px',
              backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
              color: isDarkMode ? '#ffffff' : '#000000'
            }}
          >
            <option value="created">Taariikh La Sameeyay</option>
            <option value="priority">Muhiimada</option>
            <option value="dueDate">Taariikh Dhamaad</option>
            <option value="category">Qaybta</option>
          </select>
        </div>
      </div>

      {filteredTodos.length === 0 ? (
        <div className="empty-state" style={{ textAlign: 'center', padding: '40px', color: isDarkMode ? '#aaa' : '#888' }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>
            {todos.length === 0 ? '📝' : '🔍'}
          </div>
          <p>{todos.length === 0 ? 'Hawl ma jirto! Hawl cusub ku dar' : 'Ma jiro hawl ku habboon filters-kaaga'}</p>
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              style={{ 
                padding: '8px 16px', 
                background: '#667eea', 
                color: 'white', 
                border: 'none', 
                borderRadius: '6px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Nadiifi Search
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="todo-list" style={{ 
            maxHeight: '400px', 
            overflowY: 'auto', 
            marginBottom: '1rem',
            border: `1px solid ${isDarkMode ? '#555' : '#eee'}`,
            borderRadius: '8px',
            padding: '10px',
            backgroundColor: isDarkMode ? '#2a2a2a' : 'white'
          }}>
            {filteredTodos.map((todo, index) => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                index={index}
                onToggle={toggleComplete}
                onDelete={deleteTodo}
                onEdit={editTodo}
                isDarkMode={isDarkMode}
                isTimerActive={activeTimers[todo.id] || false}
                timeSpent={timeSpent[todo.id] || 0}
                onStartTimer={() => startTimer(todo.id)}
                onStopTimer={() => stopTimer(todo.id)}
                formatTime={formatTime}
              />
            ))}
          </div>

          <div className="todo-stats" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
            gap: '10px',
            padding: '15px',
            backgroundColor: isDarkMode ? '#2a2a2a' : '#f8f9fa',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '1rem',
            textAlign: 'center',
            color: isDarkMode ? '#eee' : '#333'
          }}>
            <div>
              <div style={{ fontWeight: 'bold', color: '#667eea' }}>{todos.length}</div>
              <div style={{ color: isDarkMode ? '#aaa' : '#666' }}>Guud</div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#28a745' }}>{completedCount}</div>
              <div style={{ color: isDarkMode ? '#aaa' : '#666' }}>Dhameysay</div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#ffc107' }}>{pendingCount}</div>
              <div style={{ color: isDarkMode ? '#aaa' : '#666' }}>Sugaya</div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#dc3545' }}>{overdueCount}</div>
              <div style={{ color: isDarkMode ? '#aaa' : '#666' }}>Dhaafay</div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold', color: '#17a2b8' }}>
                {todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0}%
              </div>
              <div style={{ color: isDarkMode ? '#aaa' : '#666' }}>Dhamaystir</div>
            </div>
          </div>

          {/* Productivity Dashboard */}
          <div style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : '#f0f8ff',
            padding: '20px',
            borderRadius: '10px',
            marginBottom: '20px',
            border: `2px solid ${isDarkMode ? '#667eea' : '#667eea'}`
          }}>
            <h4 style={{ textAlign: 'center', marginBottom: '15px', color: '#667eea' }}>
              📊 Productivity Dashboard
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '15px',
              textAlign: 'center'
            }}>
              <div style={{ 
                backgroundColor: isDarkMode ? '#1e3a8a' : '#dbeafe', 
                padding: '15px', 
                borderRadius: '8px',
                border: `1px solid ${isDarkMode ? '#3b82f6' : '#3b82f6'}`
              }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>{todayCompleted}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#bbb' : '#666' }}>Maanta Dhameysay</div>
              </div>
              <div style={{ 
                backgroundColor: isDarkMode ? '#166534' : '#dcfce7', 
                padding: '15px', 
                borderRadius: '8px',
                border: `1px solid ${isDarkMode ? '#22c55e' : '#22c55e'}`
              }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#22c55e' }}>{weeklyCompleted}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#bbb' : '#666' }}>Todobaadkan</div>
              </div>
              <div style={{ 
                backgroundColor: isDarkMode ? '#991b1b' : '#fee2e2', 
                padding: '15px', 
                borderRadius: '8px',
                border: `1px solid ${isDarkMode ? '#ef4444' : '#ef4444'}`
              }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444' }}>{highPriorityPending}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#bbb' : '#666' }}>Muhiim Sugaya</div>
              </div>
              <div style={{ 
                backgroundColor: isDarkMode ? '#7c2d12' : '#fed7aa', 
                padding: '15px', 
                borderRadius: '8px',
                border: `1px solid ${isDarkMode ? '#ea580c' : '#ea580c'}`
              }}>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#ea580c' }}>
                  {avgCompletionTime ? `${avgCompletionTime.toFixed(1)}d` : '0d'}
                </div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#bbb' : '#666' }}>Celceliska Waqtiga</div>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '20px',
            border: `1px solid ${isDarkMode ? '#555' : '#eee'}`
          }}>
            <h4 style={{ textAlign: 'center', marginBottom: '15px' }}>🔔 Smart Notifications</h4>
            <div style={{ textAlign: 'center' }}>
              {!notificationsEnabled ? (
                <div>
                  <p style={{ color: isDarkMode ? '#ccc' : '#666', fontSize: '14px', marginBottom: '15px' }}>
                    Enable notifications si aad u hesho ogeysiis markii hawlahaagu dhamaadaan ama ay u dhow yihiin dhamaadka.
                  </p>
                  <button
                    onClick={requestNotificationPermission}
                    style={{
                      padding: '12px 24px',
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: 'bold'
                    }}
                  >
                    🔔 Enable Notifications
                  </button>
                </div>
              ) : (
                <div>
                  <p style={{ color: '#28a745', fontSize: '14px', marginBottom: '10px', fontWeight: 'bold' }}>
                    ✅ Notifications waa enabled! 
                  </p>
                  <p style={{ color: isDarkMode ? '#ccc' : '#666', fontSize: '13px' }}>
                    Waxaad ogaan doontaa:
                    <br />• Markii hawl dhameysato
                    <br />• Markii hawl u dhow dhamaadka (24 hours)
                    <br />• Daily productivity reminders
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Advanced Storage Management */}
          <div style={{
            backgroundColor: isDarkMode ? '#2a2a2a' : 'white',
            padding: '20px',
            borderRadius: '10px',
            marginBottom: '20px',
            border: `2px solid ${isDarkMode ? '#667eea' : '#667eea'}`
          }}>
            <h4 style={{ textAlign: 'center', marginBottom: '15px', color: '#667eea' }}>
              🛡️ Advanced Data Management
            </h4>
            
            {/* Last Save Info */}
            <div style={{
              backgroundColor: isDarkMode ? '#1e3a8a' : '#dbeafe',
              padding: '10px',
              borderRadius: '6px',
              marginBottom: '15px',
              textAlign: 'center',
              fontSize: '13px'
            }}>
              <strong>📅 Last Auto-Save:</strong> {
                localStorage.getItem(STORAGE_KEYS.lastSave) ? 
                new Date(localStorage.getItem(STORAGE_KEYS.lastSave)).toLocaleString('so-SO') : 
                'Never'
              }
            </div>

            {/* Main Backup Controls */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '15px' }}>
              <button 
                onClick={exportTodos}
                disabled={todos.length === 0}
                style={{
                  padding: '12px 16px',
                  background: todos.length > 0 ? '#28a745' : '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: todos.length > 0 ? 'pointer' : 'not-allowed',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}
              >
                📥 Full Export ({todos.length})
              </button>
              
              <label style={{
                padding: '12px 16px',
                background: '#17a2b8',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                textAlign: 'center'
              }}>
                📤 Import Backup
                <input
                  type="file"
                  accept=".json"
                  onChange={importTodos}
                  style={{ display: 'none' }}
                />
              </label>

              <button 
                onClick={checkStorageHealth}
                style={{
                  padding: '12px 16px',
                  background: '#6f42c1',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}
              >
                💊 Storage Health
              </button>
            </div>

            {/* Recovery Options */}
            <div style={{
              backgroundColor: isDarkMode ? '#1e1e1e' : '#f8f9ff',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '15px',
              border: `1px solid ${isDarkMode ? '#555' : '#eee'}`
            }}>
              <h5 style={{ color: '#dc3545', marginBottom: '10px', textAlign: 'center' }}>
                🔄 Data Recovery Options
              </h5>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
                <button 
                  onClick={() => recoverFromBackup(1)}
                  style={{
                    padding: '8px 12px',
                    background: '#fd7e14',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  📋 Backup 1
                </button>
                
                <button 
                  onClick={() => recoverFromBackup(2)}
                  style={{
                    padding: '8px 12px',
                    background: '#fd7e14',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  📋 Backup 2
                </button>
                
                <button 
                  onClick={clearAllStorage}
                  style={{
                    padding: '8px 12px',
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  🗑️ Clear All
                </button>
              </div>
            </div>

            {/* Auto-Backup Status */}
            <div style={{
              backgroundColor: isDarkMode ? '#166534' : '#dcfce7',
              padding: '10px',
              borderRadius: '6px',
              textAlign: 'center',
              fontSize: '12px',
              color: isDarkMode ? '#22c55e' : '#166534'
            }}>
              ✅ <strong>Auto-Backup Enabled:</strong> Xogta waa la kaydiyaa automatic-ally with 3 rotating backups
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
                  background: isDarkMode ? '#6c757d' : '#6c757d',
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

// Enhanced TodoItem component
function TodoItem({ todo, index, onToggle, onDelete, onEdit, isDarkMode, isTimerActive, timeSpent, onStartTimer, onStopTimer, formatTime }) {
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

  const category = CATEGORIES.find(cat => cat.id === todo.category);
  const priority = PRIORITIES.find(p => p.id === todo.priority);

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;
  const isDueSoon = todo.dueDate && !todo.completed && !isOverdue && 
    new Date(todo.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000); // Within 24 hours

  const createdDate = new Date(todo.createdAt).toLocaleDateString('so-SO');

  return (
    <div 
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px',
        border: `2px solid ${isOverdue ? '#dc3545' : isDueSoon ? '#ffc107' : (isDarkMode ? '#555' : '#eee')}`,
        borderRadius: '8px',
        marginBottom: '8px',
        backgroundColor: todo.completed ? (isDarkMode ? '#333' : '#f1f3f4') : isOverdue ? '#fff5f5' : isDueSoon ? '#fffbf0' : (isDarkMode ? '#2a2a2a' : 'white'),
        opacity: todo.completed ? 0.7 : 1,
        transition: 'all 0.3s',
        color: isDarkMode ? '#ffffff' : '#000000'
      }}
    >
      <div style={{ 
        fontSize: '12px', 
        color: isDarkMode ? '#aaa' : '#999', 
        minWidth: '20px',
        textAlign: 'center'
      }}>
        {index + 1}
      </div>

      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{ cursor: 'pointer', accentColor: '#667eea' }}
      />

      {/* Category & Priority */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '60px' }}>
        <span style={{ fontSize: '20px' }}>{category?.emoji}</span>
        <span style={{ fontSize: '16px' }}>{priority?.emoji}</span>
      </div>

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
            border: `2px solid ${isDarkMode ? '#667eea' : '#667eea'}`, 
            borderRadius: '4px',
            fontSize: '14px',
            backgroundColor: isDarkMode ? '#333' : 'white',
            color: isDarkMode ? '#fff' : '#000'
          }}
          autoFocus
        />
      ) : (
        <div style={{ flex: 1 }}>
          <span 
            style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none',
              fontSize: '14px',
              display: 'block',
              fontWeight: priority?.id === 'high' ? 'bold' : 'normal',
              color: isDarkMode ? '#ffffff' : '#000000'
            }}
          >
            {todo.text}
          </span>
          <div style={{ fontSize: '11px', color: isDarkMode ? '#bbb' : '#999', marginTop: '4px' }}>
            <span>{category?.name} • {priority?.name}</span>
            {todo.dueDate && (
              <span style={{ 
                marginLeft: '8px',
                color: isOverdue ? '#dc3545' : isDueSoon ? '#ff8c00' : (isDarkMode ? '#aaa' : '#666')
              }}>
                📅 {new Date(todo.dueDate).toLocaleDateString('so-SO')}
                {isOverdue && ' (Dhaafay!)'}
                {isDueSoon && ' (Dhow!)'}
              </span>
            )}
            <span style={{ marginLeft: '8px' }}>• {createdDate}</span>
            {timeSpent > 0 && (
              <span style={{ 
                marginLeft: '8px',
                color: '#17a2b8',
                fontWeight: 'bold'
              }}>
                ⏰ {formatTime(timeSpent)}
              </span>
            )}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
        {!isEditing && !todo.completed && (
          <button 
            onClick={isTimerActive ? onStopTimer : onStartTimer}
            style={{
              background: isTimerActive ? '#dc3545' : '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
            title={isTimerActive ? 'Stop Timer' : 'Start Timer'}
          >
            {isTimerActive ? '⏸️' : '▶️'}
          </button>
        )}
        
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
                borderRadius: '4px',
                color: isDarkMode ? '#ffffff' : '#333'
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
                borderRadius: '4px',
                color: isDarkMode ? '#ffffff' : '#333'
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
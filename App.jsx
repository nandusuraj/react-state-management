import React, { useMemo, useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Learn React fundamentals', category: 'React', priority: 'High', description: 'Understand components and hooks.', completed: true },
  { id: 2, title: 'Practice JavaScript', category: 'JavaScript', priority: 'Medium', description: 'Revise arrays, objects and functions.', completed: false },
  { id: 3, title: 'Build a mini project', category: 'Project', priority: 'High', description: 'Apply what I have learned.', completed: false },
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [darkMode, setDarkMode] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'React', priority: 'Medium', description: '' });

  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visibleTasks = useMemo(() => tasks.filter(task => {
    const matchesSearch = `${task.title} ${task.description}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || (filter === 'Completed' ? task.completed : !task.completed);
    return matchesSearch && matchesFilter;
  }), [tasks, search, filter]);

  function saveTask(event) {
    event.preventDefault();
    if (!form.title.trim()) return;
    if (editingId) setTasks(current => current.map(task => task.id === editingId ? { ...task, ...form } : task));
    else setTasks(current => [...current, { ...form, id: Date.now(), completed: false }]);
    closeForm();
  }
  function closeForm() { setShowForm(false); setEditingId(null); setForm({ title: '', category: 'React', priority: 'Medium', description: '' }); }
  function editTask(task) { setEditingId(task.id); setForm({ title: task.title, category: task.category, priority: task.priority, description: task.description }); setShowForm(true); }
  function toggleTask(id) { setTasks(current => current.map(task => task.id === id ? { ...task, completed: !task.completed } : task)); }
  function deleteTask(id) { setTasks(current => current.filter(task => task.id !== id)); }

  return <div className={darkMode ? 'app dark' : 'app'}>
    <aside className="sidebar"><div className="brand"><span className="brand-icon">✳</span><div><b>daysync.</b><small>PERSONAL WORKSPACE</small></div></div>
      <p className="side-label">WORKSPACE</p><nav><a className="active">✦ &nbsp; Overview</a><a>▦ &nbsp; My Tasks</a><a>◉ &nbsp; My Profile</a><a>▤ &nbsp; React Counter</a></nav>
      <div className="reminder"><b>✦ DAILY REMINDER</b><p>Small steps create big changes.</p></div><button className="theme-btn" onClick={() => setDarkMode(v => !v)}>{darkMode ? '☀ Light Mode' : '☾ Dark Mode'}</button>
      <div className="profile"><span className="avatar">M</span><div><b>nandu Manoj</b><small>Web Developer Intern</small></div></div>
    </aside>
    <main className="main"><header className="topbar">Workspace / Overview <span>● Saved locally</span></header>
      <section className="welcome"><div><p className="eyebrow">YOUR PERSONAL SPACE</p><h1>Hello, Megha!</h1><p>Stay organized. Stay in sync.</p></div><button className="primary" onClick={() => setShowForm(true)}>＋ New Task</button></section>
      <section className="hero"><p className="eyebrow">YOUR PRODUCTIVITY JOURNEY</p><h2>Good things take practice.</h2><p>You have completed {completed} out of {tasks.length} tasks. Keep moving forward!</p><button className="light-btn" onClick={() => document.getElementById('task-manager').scrollIntoView({behavior:'smooth'})}>Explore my tasks →</button><span className="sparkle">✳</span></section>
      <section className="stats"><Stat icon="▦" label="Total Tasks" value={tasks.length}/><Stat icon="✓" label="Completed" value={completed}/><Stat icon="◷" label="Pending" value={pending}/><Stat icon="↗" label="Progress" value={`${progress}%`}/></section>
      <section className="progress-card"><div className="progress-head"><div><h3>Your Progress</h3><p>Track your daily accomplishments.</p></div><strong>{progress}%</strong></div><div className="bar"><span style={{width:`${progress}%`}}/></div><div className="progress-foot"><small>{completed} completed</small><small>{pending} remaining</small></div></section>
      <section className="manager" id="task-manager"><div className="manager-head"><div><h3>Task Manager</h3><p>Organize and update your learning tasks.</p></div><button className="primary" onClick={() => setShowForm(true)}>＋ Add Task</button></div>
        <div className="filters"><input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)}/><select value={filter} onChange={e => setFilter(e.target.value)}><option>All</option><option>Pending</option><option>Completed</option></select></div>
        <div className="task-list">{visibleTasks.map(task => <article className="task" key={task.id}><input aria-label="Mark completed" type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)}/><div className="task-info"><b className={task.completed ? 'done' : ''}>{task.title}</b><p>{task.description}</p><small>{task.category}</small></div><span className={`tag ${task.priority.toLowerCase()}`}>{task.priority}</span><span className={`tag ${task.completed ? 'complete' : 'pending'}`}>{task.completed ? 'Completed' : 'Pending'}</span><button className="icon-btn" onClick={() => editTask(task)} aria-label="Edit task">✎</button><button className="icon-btn" onClick={() => deleteTask(task.id)} aria-label="Delete task">×</button></article>)}{visibleTasks.length === 0 && <p className="empty">No tasks found. Add a task to get started.</p>}</div>
      </section>
    </main>
    {showForm && <div className="overlay" onClick={closeForm}><form className="modal" onSubmit={saveTask} onClick={e => e.stopPropagation()}><button type="button" className="close" onClick={closeForm}>×</button><p className="eyebrow">YOUR WORKSPACE</p><h2>{editingId ? 'Edit Task' : 'Create a Task'}</h2><label>Task Name<input required value={form.title} onChange={e => setForm({...form,title:e.target.value})} placeholder="Enter task name"/></label><div className="two"><label>Category<select value={form.category} onChange={e => setForm({...form,category:e.target.value})}><option>React</option><option>JavaScript</option><option>Project</option><option>Personal</option></select></label><label>Priority<select value={form.priority} onChange={e => setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label></div><label>Description<textarea rows="4" value={form.description} onChange={e => setForm({...form,description:e.target.value})} placeholder="Describe your task"/></label><div className="modal-actions"><button type="button" className="cancel" onClick={closeForm}>Cancel</button><button className="primary">＋ {editingId ? 'Save Changes' : 'Create Task'}</button></div></form></div>}
  </div>;
}
function Stat({icon,label,value}) { return <div className="stat"><span>{icon}</span><small>{label}</small><b>{value}</b></div>; }

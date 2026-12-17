
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  useLocation,
} from 'react-router-dom'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const TOKEN_KEY = 'biztrack360_token'

const roleLabels = {
  administrator: 'Administrator',
  business_owner: 'Business Owner',
  manager: 'Manager',
  employee: 'Employee',
  investor: 'Investor',
}

function getRoleLabel(role) {
  if (!role) return 'User'
  return roleLabels[role.toLowerCase()] ||
    role.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

const navigation = [
  { label: 'Overview', path: '/dashboard', icon: '▦' },
  { label: 'Tasks', path: '/dashboard/tasks', icon: '✓' },
  { label: 'Meetings', path: '/dashboard/meetings', icon: '▣' },
  { label: 'KPI & Performance', path: '/dashboard/kpi', icon: '↗' },
  { label: 'Finance', path: '/dashboard/finance', icon: '$' },
  { label: 'Documents', path: '/dashboard/documents', icon: '▤' },
  { label: 'Notifications', path: '/dashboard/notifications', icon: '♧' },
  { label: 'Reports', path: '/dashboard/reports', icon: '▥' },
]

function PageHeading({ title, description, action }) {
  return (
    <div className="module-heading">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {action}
    </div>
  )
}

function MetricCard({ icon, label, value, note, color = 'purple' }) {
  return (
    <article className="stat-card">
      <span className={`stat-icon ${color}`}>{icon}</span>
      <p>{label}</p>
      <h3>{value}</h3>
      <span className="stat-note">{note}</span>
    </article>
  )
}

// SHARED API REQUEST
async function apiRequest(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY)

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  const result = await response.json().catch(() => ({}))

  if (!response.ok || result.success === false) {
    throw new Error(result.message || `Request failed (${response.status}).`)
  }

  return result
}

// LOGIN PAGE
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Login failed. Please try again.')
      }

      const { token, user } = result.data || {}

      if (!token || !user) {
        throw new Error('The server returned an incomplete login response.')
      }

      localStorage.setItem(TOKEN_KEY, token)
      onLogin(user)
    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Could not connect to the backend. Make sure the backend server is running.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand">
          <div className="brand-mark">B</div>
          <span>BizTrack<span className="brand-highlight">360</span></span>
        </div>

        <div className="login-heading">
          <p className="eyebrow">BUSINESS MANAGEMENT PLATFORM</p>
          <h1>Welcome back</h1>
          <p>Sign in to continue to your workspace.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'} <span>→</span>
          </button>
        </form>

        <p className="demo-notice">
          Sign in using your registered BizTrack360 account.
        </p>
      </section>
    </main>
  )
}

// TASKS PAGE - BACKEND CONNECTED
function TasksPage({ user }) {
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assigned_to_user_id: '',
    start_date: '',
    due_date: '',
  })

  const role = (user?.role || '').toLowerCase()
  const canManageTasks = ['administrator', 'business_owner', 'manager'].includes(role)

  async function loadTasks() {
    setLoading(true)
    setError('')

    try {
      const result = await apiRequest('/tasks')
      setTasks(Array.isArray(result.data) ? result.data : [])
    } catch (err) {
      setError(err.message || 'Could not load tasks.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleAddTask(event) {
    event.preventDefault()
    setError('')

    if (
      formData.start_date &&
      formData.due_date &&
      formData.start_date > formData.due_date
    ) {
      setError('Due date must be on or after the start date.')
      return
    }

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      assigned_to_user_id: Number(formData.assigned_to_user_id),
      start_date: formData.start_date || null,
      due_date: formData.due_date || null,
    }

    setSaving(true)

    try {
      await apiRequest('/tasks', {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        assigned_to_user_id: '',
        start_date: '',
        due_date: '',
      })

      setShowForm(false)
      await loadTasks()
    } catch (err) {
      setError(err.message || 'Could not create task.')
    } finally {
      setSaving(false)
    }
  }

  async function updateTask(taskId, updates) {
    setError('')

    try {
      const result = await apiRequest(`/tasks/${taskId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      })

      if (result.data) {
        setTasks((previous) =>
          previous.map((task) =>
            task.task_id === taskId ? result.data : task
          )
        )
      } else {
        await loadTasks()
      }
    } catch (err) {
      setError(err.message || 'Could not update task.')
    }
  }

  async function updateStatus(task, newStatus) {
    const updates = { status: newStatus }

    if (newStatus === 'completed') updates.progress_percent = 100
    if (newStatus === 'pending') updates.progress_percent = 0

    await updateTask(task.task_id, updates)
  }

  async function updateProgress(task, value) {
    const progress = Number(value)

    if (!Number.isInteger(progress) || progress < 0 || progress > 100) {
      setError('Progress must be a whole number from 0 to 100.')
      return
    }

    const updates = { progress_percent: progress }

    if (progress === 100) updates.status = 'completed'
    else if (progress === 0 && task.status === 'completed') {
      updates.status = 'pending'
    }

    await updateTask(task.task_id, updates)
  }

  const completed = tasks.filter((task) => task.status === 'completed').length
  const inProgress = tasks.filter((task) => task.status === 'in_progress').length
  const pending = tasks.filter((task) => task.status === 'pending').length

  return (
    <section className="tasks-page">
      <PageHeading
        title="Manage Tasks"
        description="Create, assign and track your business tasks."
        action={canManageTasks ? (
          <button
            className="primary-button"
            onClick={() => setShowForm((value) => !value)}
          >
            {showForm ? 'Cancel' : '+ Add Task'}
          </button>
        ) : null}
      />

      <div className="task-stats">
        <MetricCard icon="✓" label="Total Tasks" value={tasks.length} note="Tasks from the database" color="purple" />
        <MetricCard icon="◷" label="In Progress" value={inProgress} note="Currently being worked on" color="blue" />
        <MetricCard icon="★" label="Completed" value={completed} note={`${pending} tasks still pending`} color="green" />
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      {showForm && canManageTasks && (
        <form className="content-card task-form" onSubmit={handleAddTask}>
          <h3>Create New Task</h3>
          <p className="form-description">Enter the details for your new task.</p>

          <div className="form-grid">
            <div>
              <label htmlFor="task-title">Task Title</label>
              <input
                id="task-title"
                type="text"
                maxLength="180"
                placeholder="Enter task title"
                value={formData.title}
                onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                required
              />
            </div>

            <div>
              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                value={formData.priority}
                onChange={(event) => setFormData({ ...formData, priority: event.target.value })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div className="form-full">
              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                placeholder="Describe the task"
                value={formData.description}
                onChange={(event) => setFormData({ ...formData, description: event.target.value })}
              />
            </div>

            <div>
              <label htmlFor="assigned-user">Assigned Employee ID</label>
              <input
                id="assigned-user"
                type="number"
                min="1"
                placeholder="Enter employee ID"
                value={formData.assigned_to_user_id}
                onChange={(event) => setFormData({ ...formData, assigned_to_user_id: event.target.value })}
                required
              />
            </div>

            <div>
              <label htmlFor="start-date">Start Date</label>
              <input
                id="start-date"
                type="date"
                value={formData.start_date}
                onChange={(event) => setFormData({ ...formData, start_date: event.target.value })}
              />
            </div>

            <div>
              <label htmlFor="due-date">Due Date</label>
              <input
                id="due-date"
                type="date"
                value={formData.due_date}
                onChange={(event) => setFormData({ ...formData, due_date: event.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? 'Saving...' : 'Save Task'}
          </button>
        </form>
      )}

      <section className="content-card">
        <div className="card-heading">
          <div>
            <h3>{canManageTasks ? 'All Tasks' : 'My Assigned Tasks'}</h3>
            <p>
              {canManageTasks
                ? 'Monitor assignments and update their status.'
                : 'View and update tasks assigned to you.'}
            </p>
          </div>
          <span className="small-tag">{tasks.length} TASKS</span>
        </div>

        {loading ? (
          <p>Loading tasks from the database...</p>
        ) : tasks.length === 0 ? (
          <p>No tasks were found for this account.</p>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <article className="task-item" key={task.task_id}>
                <div className="task-details">
                  <div className="task-title-row">
                    <h4>{task.title}</h4>
                    <span className={`priority-badge ${task.priority}`}>
                      {task.priority}
                    </span>
                  </div>

                  <p>{task.description || 'No description provided.'}</p>

                  <div className="task-meta">
                    {canManageTasks && (
                      <span>Employee #{task.assigned_to_user_id ?? 'Not assigned'}</span>
                    )}
                    <span>
                      Due: {task.due_date ? String(task.due_date).slice(0, 10) : 'Not set'}
                    </span>
                  </div>

                  <div className="progress-heading">
                    <span>Progress</span>
                    <strong>{Number(task.progress_percent) || 0}%</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.min(100, Math.max(0, Number(task.progress_percent) || 0))}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="task-status-control">
                  <label htmlFor={`status-${task.task_id}`}>Status</label>
                  <select
                    id={`status-${task.task_id}`}
                    value={task.status}
                    onChange={(event) => updateStatus(task, event.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <label htmlFor={`progress-${task.task_id}`}>Progress (%)</label>
                  <input
                    id={`progress-${task.task_id}`}
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    defaultValue={Number(task.progress_percent) || 0}
                    onBlur={(event) => {
                      if (Number(event.target.value) !== (Number(task.progress_percent) || 0)) {
                        updateProgress(task, event.target.value)
                      }
                    }}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="demo-notice">
        Tasks are loaded from the BizTrack360 backend. Access and update permissions are enforced by the backend.
      </p>
    </section>
  )
}

// MEETINGS PAGE - BACKEND CONNECTED
function MeetingsPage({ user }) {
  const [meetings, setMeetings] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    start_at: '',
    end_at: '',
  })

  const role = (user?.role || '').toLowerCase()
  const canManage = ['administrator', 'business_owner', 'manager'].includes(role)

  async function loadMeetings() {
    setLoading(true)
    setError('')

    try {
      const result = await apiRequest('/meetings')
      setMeetings(Array.isArray(result.data) ? result.data : [])
    } catch (err) {
      setError(err.message || 'Could not load meetings.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMeetings()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleCreateMeeting(event) {
    event.preventDefault()
    setError('')

    if (new Date(formData.end_at) <= new Date(formData.start_at)) {
      setError('End time must be later than start time.')
      return
    }

    setSaving(true)

    try {
      await apiRequest('/meetings', {
        method: 'POST',
        body: JSON.stringify(formData),
      })

      setFormData({
        title: '',
        description: '',
        location: '',
        start_at: '',
        end_at: '',
      })

      setShowForm(false)
      await loadMeetings()
    } catch (err) {
      setError(err.message || 'Could not create meeting.')
    } finally {
      setSaving(false)
    }
  }

  function formatDate(value) {
    if (!value) return 'Not set'

    const date = new Date(value)

    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleString()
  }

  const upcoming = meetings.filter(
    (meeting) => meeting.start_at && new Date(meeting.start_at) >= new Date()
  ).length

  const completed = meetings.filter(
    (meeting) => meeting.status === 'completed'
  ).length

  return (
    <section className="module-page">
      <PageHeading
        title="Meetings"
        description="Create and manage your team's meetings."
        action={canManage ? (
          <button
            className="primary-button"
            onClick={() => setShowForm((value) => !value)}
          >
            {showForm ? 'Cancel' : '+ Schedule Meeting'}
          </button>
        ) : null}
      />

      <div className="stats-grid">
        <MetricCard icon="▣" label="Total Meetings" value={meetings.length} note="Meetings from database" color="purple" />
        <MetricCard icon="◷" label="Upcoming" value={upcoming} note="Scheduled meetings" color="blue" />
        <MetricCard icon="✓" label="Completed" value={completed} note="Completed meetings" color="green" />
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      {showForm && canManage && (
        <form className="content-card task-form" onSubmit={handleCreateMeeting}>
          <h3>Schedule New Meeting</h3>
          <p className="form-description">Enter the meeting details below.</p>

          <div className="form-grid">
            <div className="form-full">
              <label htmlFor="meeting-title">Meeting Title</label>
              <input
                id="meeting-title"
                type="text"
                value={formData.title}
                onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                required
              />
            </div>

            <div className="form-full">
              <label htmlFor="meeting-description">Description</label>
              <textarea
                id="meeting-description"
                value={formData.description}
                onChange={(event) => setFormData({ ...formData, description: event.target.value })}
              />
            </div>

            <div className="form-full">
              <label htmlFor="meeting-location">Location</label>
              <input
                id="meeting-location"
                type="text"
                value={formData.location}
                onChange={(event) => setFormData({ ...formData, location: event.target.value })}
                required
              />
            </div>

            <div>
              <label htmlFor="meeting-start">Start Date and Time</label>
              <input
                id="meeting-start"
                type="datetime-local"
                value={formData.start_at}
                onChange={(event) => setFormData({ ...formData, start_at: event.target.value })}
                required
              />
            </div>

            <div>
              <label htmlFor="meeting-end">End Date and Time</label>
              <input
                id="meeting-end"
                type="datetime-local"
                value={formData.end_at}
                onChange={(event) => setFormData({ ...formData, end_at: event.target.value })}
                required
              />
            </div>
          </div>

          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? 'Saving...' : 'Create Meeting'}
          </button>
        </form>
      )}

      <section className="content-card">
        <div className="card-heading">
          <div>
            <h3>Meeting Schedule</h3>
            <p>Your meetings retrieved from the backend.</p>
          </div>
          <span className="small-tag">{meetings.length} MEETINGS</span>
        </div>

        {loading ? (
          <p>Loading meetings from database...</p>
        ) : meetings.length === 0 ? (
          <p>No meetings found.</p>
        ) : (
          <div className="task-list">
            {meetings.map((meeting) => (
              <article className="task-item" key={meeting.meeting_id}>
                <div className="task-details">
                  <div className="task-title-row">
                    <h4>{meeting.title}</h4>
                    <span className="priority-badge medium">
                      {meeting.status || 'Scheduled'}
                    </span>
                  </div>

                  <p>{meeting.description || 'No description provided.'}</p>

                  <div className="task-meta">
                    <span>Location: {meeting.location || 'Not specified'}</span>
                  </div>

                  <div className="task-meta">
                    <span>Starts: {formatDate(meeting.start_at)}</span>
                  </div>

                  <div className="task-meta">
                    <span>Ends: {formatDate(meeting.end_at)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="demo-notice">
        Meetings are retrieved from the BizTrack360 backend.
      </p>
    </section>
  )
}

// REUSABLE SAMPLE MODULE
function SampleModulePage({
  title,
  description,
  stats,
  sectionTitle,
  sectionDescription,
  items,
  notice,
}) {
  return (
    <section className="module-page">
      <PageHeading title={title} description={description} />

      <div className="stats-grid">
        {stats.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </div>

      <section className="content-card module-table-card">
        <div className="card-heading">
          <div>
            <h3>{sectionTitle}</h3>
            <p>{sectionDescription}</p>
          </div>
          <span className="small-tag">SAMPLE DATA</span>
        </div>

        <div className="module-list">
          {items.map((item) => (
            <article className={`module-list-item ${item.extraClass || ''}`} key={item.title}>
              <div className={`list-icon ${item.color || 'purple'}`}>
                {item.icon || '▤'}
              </div>

              <div className="list-main">
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
                {item.sub && <span>{item.sub}</span>}
              </div>

              {item.trailing && (
                <span className={`status-badge ${(item.status || 'upcoming').toLowerCase()}`}>
                  {item.trailing}
                </span>
              )}

              {item.amount && (
                <strong className={`transaction-amount ${item.type}`}>
                  {item.amount}
                </strong>
              )}
            </article>
          ))}
        </div>
      </section>

      <p className="demo-notice">{notice}</p>
    </section>
  )
}

// KPI PAGE
function KpiPage() {
  const indicators = [
    { name: 'Project Completion', value: 86, color: 'purple' },
    { name: 'Team Productivity', value: 78, color: 'blue' },
    { name: 'Customer Satisfaction', value: 92, color: 'green' },
    { name: 'Task Completion Rate', value: 70, color: 'orange' },
  ]

  return (
    <section className="module-page">
      <PageHeading
        title="KPI & Performance"
        description="Monitor key business indicators and team performance."
      />

      <div className="stats-grid">
        <MetricCard icon="↗" label="Overall Performance" value="86%" note="Sample performance score" color="purple" />
        <MetricCard icon="✓" label="Goals Achieved" value="18" note="Out of 24 sample goals" color="green" />
        <MetricCard icon="◷" label="Active Goals" value="06" note="Currently being tracked" color="blue" />
        <MetricCard icon="★" label="Team Rating" value="4.6/5" note="Sample team rating" color="orange" />
      </div>

      <section className="content-card performance-card">
        <div className="card-heading">
          <div>
            <h3>Performance Indicators</h3>
            <p>Progress against sample business targets</p>
          </div>
          <span className="small-tag">DEMO</span>
        </div>

        <div className="indicator-list">
          {indicators.map((item) => (
            <div className="indicator-item" key={item.name}>
              <div className="indicator-heading">
                <strong>{item.name}</strong>
                <span>{item.value}%</span>
              </div>
              <div className="progress-track">
                <div
                  className={`progress-fill ${item.color}`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="demo-notice">
        Performance figures are illustrative sample values, not live analytics.
      </p>
    </section>
  )
}

// FINANCE PAGE
function FinancePage() {
  return (
    <SampleModulePage
      title="Financial Management"
      description="Review your business income, expenses and financial position."
      stats={[
        { icon: '$', label: 'Total Revenue', value: 'PKR 85K', note: 'Sample revenue', color: 'green' },
        { icon: '↘', label: 'Total Expenses', value: 'PKR 32K', note: 'Sample expenses', color: 'orange' },
        { icon: '◈', label: 'Net Balance', value: 'PKR 53K', note: 'Revenue minus expenses', color: 'purple' },
        { icon: '↗', label: 'Monthly Growth', value: '12%', note: 'Illustrative growth', color: 'blue' },
      ]}
      sectionTitle="Recent Transactions"
      sectionDescription="Example income and expense records"
      items={[
        { title: 'Client Project Payment', detail: 'Income · 2026-12-01', icon: '↗', color: 'income', amount: '+ PKR 45,000', type: 'income' },
        { title: 'Office Supplies', detail: 'Expense · 2026-11-29', icon: '↘', color: 'expense', amount: '- PKR 8,500', type: 'expense' },
        { title: 'Service Subscription', detail: 'Expense · 2026-11-27', icon: '↘', color: 'expense', amount: '- PKR 3,000', type: 'expense' },
        { title: 'Consulting Payment', detail: 'Income · 2026-11-25', icon: '↗', color: 'income', amount: '+ PKR 28,000', type: 'income' },
      ]}
      notice="Financial figures are sample values. No real financial records are connected."
    />
  )
}

// DOCUMENTS PAGE
function DocumentsPage() {
  return (
    <SampleModulePage
      title="Documents"
      description="Organize and review important business documents."
      stats={[
        { icon: '▤', label: 'Total Documents', value: '24', note: 'Sample document records', color: 'purple' },
        { icon: '✓', label: 'Approved', value: '16', note: 'Approved documents', color: 'green' },
        { icon: '◷', label: 'Pending Review', value: '05', note: 'Awaiting review', color: 'orange' },
        { icon: '▦', label: 'Categories', value: '04', note: 'Document categories', color: 'blue' },
      ]}
      sectionTitle="Recent Documents"
      sectionDescription="Example documents in your workspace"
      items={[
        { title: 'Business Proposal.pdf', detail: 'Business · Updated 2026-12-01', trailing: 'Approved' },
        { title: 'Monthly Sales Report.xlsx', detail: 'Reports · Updated 2026-11-28', trailing: 'Pending' },
        { title: 'Team Meeting Notes.docx', detail: 'Meetings · Updated 2026-11-25', trailing: 'Approved' },
        { title: 'Project Requirements.pdf', detail: 'Projects · Updated 2026-11-20', trailing: 'Review' },
      ]}
      notice="These are example document records. File upload and storage are not connected yet."
    />
  )
}

// NOTIFICATIONS PAGE
function NotificationsPage() {
  return (
    <SampleModulePage
      title="Notifications"
      description="Stay updated with important workspace activity."
      stats={[
        { icon: '♧', label: 'Total Notifications', value: '12', note: 'Sample notifications', color: 'purple' },
        { icon: '●', label: 'Unread', value: '04', note: 'Awaiting attention', color: 'blue' },
        { icon: '✓', label: 'Read', value: '08', note: 'Previously viewed', color: 'green' },
        { icon: '!', label: 'Important', value: '02', note: 'Priority updates', color: 'orange' },
      ]}
      sectionTitle="Recent Activity"
      sectionDescription="Latest example workspace notifications"
      items={[
        { title: 'New task assigned', detail: 'A monthly report task has been assigned to Employee #5.', sub: 'Today · 09:30 AM', icon: '✓', color: 'purple', extraClass: 'notification-item' },
        { title: 'Meeting scheduled', detail: 'A weekly team meeting has been scheduled.', sub: 'Yesterday · 02:15 PM', icon: '▣', color: 'blue', extraClass: 'notification-item' },
        { title: 'Performance update', detail: 'The sample team performance score has been updated.', sub: 'Yesterday · 11:00 AM', icon: '↗', color: 'green', extraClass: 'notification-item' },
        { title: 'Document awaiting review', detail: 'A sales report is waiting for approval.', sub: 'Nov 29 · 10:00 AM', icon: '▤', color: 'orange', extraClass: 'notification-item' },
      ]}
      notice="Notifications are sample records. Live notifications are not connected."
    />
  )
}

// REPORTS PAGE
function ReportsPage() {
  return (
    <SampleModulePage
      title="Reports"
      description="Review business summaries and performance reports."
      stats={[
        { icon: '▥', label: 'Total Reports', value: '18', note: 'Sample report records', color: 'purple' },
        { icon: '✓', label: 'Generated', value: '14', note: 'Example completed reports', color: 'green' },
        { icon: '◷', label: 'Pending', value: '04', note: 'Example pending reports', color: 'orange' },
        { icon: '▦', label: 'Report Types', value: '05', note: 'Available categories', color: 'blue' },
      ]}
      sectionTitle="Available Reports"
      sectionDescription="Example business reports"
      items={[
        { title: 'Task Completion Report', detail: 'Task progress and completion summary', sub: 'Tasks · 2026-12-01', trailing: 'Available' },
        { title: 'Financial Summary Report', detail: 'Example revenue and expense overview', sub: 'Finance · 2026-11-30', trailing: 'Available' },
        { title: 'Team Performance Report', detail: 'Sample employee performance indicators', sub: 'Performance · 2026-11-28', trailing: 'Available' },
      ]}
      notice="Report records are illustrative. Report generation and downloads are not connected yet."
    />
  )
}

// DASHBOARD
function Dashboard({ user, onLogout }) {
  const location = useLocation()
  const currentPath = location.pathname.split('/')[2] || 'overview'
  const role = getRoleLabel(user.role)
  const fullName = user.full_name || 'User'

  const pageTitles = {
    overview: 'Dashboard Overview',
    tasks: 'Task Management',
    meetings: 'Meetings',
    kpi: 'KPI & Performance',
    finance: 'Financial Management',
    documents: 'Documents',
    notifications: 'Notifications',
    reports: 'Reports',
  }

  const title = pageTitles[currentPath] || 'Dashboard Overview'

  const pageComponents = {
    tasks: <TasksPage user={user} />,
    meetings: <MeetingsPage user={user} />,
    kpi: <KpiPage />,
    finance: <FinancePage />,
    documents: <DocumentsPage />,
    notifications: <NotificationsPage />,
    reports: <ReportsPage />,
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand sidebar-brand">
          <div className="brand-mark">B</div>
          <span>BizTrack<span className="brand-highlight">360</span></span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">{role.charAt(0)}</div>
          <div className="profile-info">
            <strong>{fullName}</strong>
            <span>{role}</span>
          </div>
          <button className="logout-button" onClick={onLogout} title="Sign out">
            ↪
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">BIZTRACK360 WORKSPACE</p>
            <h1>{title}</h1>
          </div>

          <div className="topbar-right">
            <span className="sample-badge">
              {currentPath === 'tasks' || currentPath === 'meetings'
                ? 'BACKEND CONNECTED'
                : 'SAMPLE DATA'}
            </span>
            <div className="topbar-avatar">{role.charAt(0)}</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Welcome, {fullName}!</h2>
            <p>You are signed in as {role}. Here is your business workspace.</p>
          </div>
          <span className="date-label">Your workspace</span>
        </section>

        {currentPath === 'overview' ? (
          <>
            <div className="stats-grid">
              <MetricCard icon="✓" label="Total Tasks" value="24" note="Sample information" color="purple" />
              <MetricCard icon="▣" label="Upcoming Meetings" value="05" note="Sample information" color="blue" />
              <MetricCard icon="↗" label="Performance" value="86%" note="Sample information" color="green" />
              <MetricCard icon="$" label="Financial Summary" value="PKR 85K" note="Sample information" color="orange" />
            </div>

            <div className="content-grid">
              <section className="content-card">
                <div className="card-heading">
                  <div>
                    <h3>Recent Activity</h3>
                    <p>Example activity in your workspace</p>
                  </div>
                  <span className="small-tag">SAMPLE</span>
                </div>

                <div className="activity-item">
                  <span className="activity-dot purple-dot"></span>
                  <div>
                    <strong>Task management</strong>
                    <p>Task activity will appear here.</p>
                  </div>
                </div>

                <div className="activity-item">
                  <span className="activity-dot blue-dot"></span>
                  <div>
                    <strong>Meeting management</strong>
                    <p>Meeting updates will appear here.</p>
                  </div>
                </div>

                <div className="activity-item">
                  <span className="activity-dot green-dot"></span>
                  <div>
                    <strong>Performance monitoring</strong>
                    <p>KPI updates will appear here.</p>
                  </div>
                </div>
              </section>

              <section className="content-card">
                <div className="card-heading">
                  <div>
                    <h3>Quick Information</h3>
                    <p>Project modules</p>
                  </div>
                </div>
                <div className="quick-info">
                  <span>Tasks and assignments</span>
                  <span>Meetings and schedules</span>
                  <span>KPI and performance</span>
                  <span>Documents and reports</span>
                </div>
              </section>
            </div>
          </>
        ) : (
          pageComponents[currentPath] || (
            <section className="content-card module-placeholder">
              <h2>Page not found</h2>
              <p>This dashboard page does not exist.</p>
            </section>
          )
        )}

        <p className="dashboard-footer">
          BizTrack360 · Frontend workspace · Other modules currently use sample data
        </p>
      </main>
    </div>
  )
}

// APP ROUTING
function AppContent() {
  const [currentUser, setCurrentUser] = useState(null)
  const navigate = useNavigate()

  function handleLogin(user) {
    setCurrentUser(user)
    navigate('/dashboard')
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY)
    setCurrentUser(null)
    navigate('/login')
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          currentUser
            ? <Navigate to="/dashboard" replace />
            : <LoginPage onLogin={handleLogin} />
        }
      />

      <Route
        path="/dashboard/*"
        element={
          currentUser
            ? <Dashboard user={currentUser} onLogout={handleLogout} />
            : <Navigate to="/login" replace />
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App

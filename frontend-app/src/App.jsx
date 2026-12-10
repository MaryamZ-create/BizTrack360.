
import { useState } from 'react'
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

// DEMO USER ROLES
const roles = [
  'Administrator',
  'Business Owner',
  'Manager',
  'Employee',
  'Investor',
]

// SIDEBAR NAVIGATION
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

// REUSABLE PAGE HEADING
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

// REUSABLE STATISTIC CARD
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

// LOGIN PAGE
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('Manager')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.')
      return
    }

    onLogin(role)
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand">
          <div className="brand-mark">B</div>
          <span>
            BizTrack<span className="brand-highlight">360</span>
          </span>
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

          <label htmlFor="role">Demo user role</label>
          <select
            id="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            {roles.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-button">
            Sign in <span>→</span>
          </button>
        </form>

        <p className="demo-notice">
          Frontend demonstration only. Backend authentication is not connected yet.
        </p>
      </section>
    </main>
  )
}

// TASKS PAGE
function TasksPage() {
  const [tasks, setTasks] = useState([
    {
      task_id: 1,
      title: 'Prepare monthly report',
      description: 'Prepare the business performance report.',
      status: 'pending',
      priority: 'high',
      assigned_to_user_id: 5,
      start_date: '2026-12-03',
      due_date: '2026-12-10',
      progress_percent: 0,
    },
    {
      task_id: 2,
      title: 'Review sales data',
      description: 'Check the latest sales figures.',
      status: 'in_progress',
      priority: 'medium',
      assigned_to_user_id: 6,
      start_date: '2026-12-01',
      due_date: '2026-12-08',
      progress_percent: 50,
    },
    {
      task_id: 3,
      title: 'Update business plan',
      description: 'Review and update the business plan.',
      status: 'completed',
      priority: 'low',
      assigned_to_user_id: 7,
      start_date: '2026-11-25',
      due_date: '2026-12-01',
      progress_percent: 100,
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [formError, setFormError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assigned_to_user_id: '',
    start_date: '',
    due_date: '',
  })

  function handleAddTask(event) {
    event.preventDefault()
    setFormError('')

    if (!formData.title.trim()) {
      setFormError('Please enter a task title.')
      return
    }

    if (!formData.assigned_to_user_id || Number(formData.assigned_to_user_id) < 1) {
      setFormError('Please enter a valid employee ID.')
      return
    }

    if (formData.start_date > formData.due_date) {
      setFormError('Due date must be on or after the start date.')
      return
    }

    const newTask = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      task_id: Date.now(),
      assigned_to_user_id: Number(formData.assigned_to_user_id),
      status: 'pending',
      progress_percent: 0,
    }

    setTasks((previous) => [...previous, newTask])
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      assigned_to_user_id: '',
      start_date: '',
      due_date: '',
    })
    setShowForm(false)
    setSearchTerm('')
    setStatusFilter('all')
  }

  function updateStatus(taskId, newStatus) {
    setTasks((previous) =>
      previous.map((task) =>
        task.task_id === taskId
          ? {
              ...task,
              status: newStatus,
              progress_percent:
                newStatus === 'completed'
                  ? 100
                  : newStatus === 'pending'
                    ? 0
                    : task.progress_percent,
            }
          : task
      )
    )
  }

  function updateProgress(taskId, newProgress) {
    const progress = Number(newProgress)
    const updatedStatus =
      progress === 100 ? 'completed' : progress === 0 ? 'pending' : 'in_progress'

    setTasks((previous) =>
      previous.map((task) =>
        task.task_id === taskId
          ? { ...task, progress_percent: progress, status: updatedStatus }
          : task
      )
    )
  }

  const completed = tasks.filter((task) => task.status === 'completed').length
  const inProgress = tasks.filter((task) => task.status === 'in_progress').length
  const pending = tasks.filter((task) => task.status === 'pending').length
  const cancelled = tasks.filter((task) => task.status === 'cancelled').length

  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.trim().toLowerCase()
    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search) ||
      String(task.assigned_to_user_id).includes(search)
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <section className="tasks-page">
      <PageHeading
        title="Manage Tasks"
        description="Create, assign and track your business tasks."
        action={
          <button
            className="primary-button"
            onClick={() => {
              setShowForm((previous) => !previous)
              setFormError('')
            }}
          >
            {showForm ? 'Cancel' : '+ Add Task'}
          </button>
        }
      />

      <div className="task-stats">
        <MetricCard icon="✓" label="Total Tasks" value={tasks.length} note="All assigned tasks" color="purple" />
        <MetricCard icon="◷" label="In Progress" value={inProgress} note="Currently being worked on" color="blue" />
        <MetricCard icon="★" label="Completed" value={completed} note={`${pending} pending · ${cancelled} cancelled`} color="green" />
      </div>

      {showForm && (
        <form className="content-card task-form" onSubmit={handleAddTask}>
          <h3>Create New Task</h3>
          <p className="form-description">Enter the details for your new task.</p>

          <div className="form-grid">
            <div>
              <label htmlFor="task-title">Task Title</label>
              <input
                id="task-title"
                type="text"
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
                step="1"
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
                required
              />
            </div>

            <div>
              <label htmlFor="due-date">Due Date</label>
              <input
                id="due-date"
                type="date"
                min={formData.start_date || undefined}
                value={formData.due_date}
                onChange={(event) => setFormData({ ...formData, due_date: event.target.value })}
                required
              />
            </div>
          </div>

          {formError && <p className="form-error">{formError}</p>}
          <button type="submit" className="primary-button">Save Task</button>
        </form>
      )}

      <section className="content-card">
        <div className="card-heading">
          <div>
            <h3>All Tasks</h3>
            <p>Search tasks, filter by status and update their progress.</p>
          </div>
          <span className="small-tag">{filteredTasks.length} OF {tasks.length} TASKS</span>
        </div>

        <div
          className="task-toolbar"
          style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}
        >
          <div style={{ flex: '1 1 220px' }}>
            <label htmlFor="task-search">Search tasks</label>
            <input
              id="task-search"
              type="search"
              placeholder="Search title, description or employee ID"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ flex: '0 1 200px' }}>
            <label htmlFor="task-filter">Filter by status</label>
            <select
              id="task-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              style={{ width: '100%' }}
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="task-list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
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
                    <span>Employee #{task.assigned_to_user_id}</span>
                    <span>Start: {task.start_date}</span>
                    <span>Due: {task.due_date}</span>
                  </div>

                  <div className="progress-heading">
                    <span>Progress</span>
                    <strong>{task.progress_percent}%</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${task.progress_percent}%` }}
                    />
                  </div>

                  <label className="task-status-control" style={{ marginTop: '12px' }}>
                    Update progress
                    <select
                      value={task.progress_percent}
                      onChange={(event) => updateProgress(task.task_id, event.target.value)}
                    >
                      <option value="0">0%</option>
                      <option value="25">25%</option>
                      <option value="50">50%</option>
                      <option value="75">75%</option>
                      <option value="100">100%</option>
                    </select>
                  </label>
                </div>

                <label className="task-status-control">
                  Status
                  <select
                    value={task.status}
                    onChange={(event) => updateStatus(task.task_id, event.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </label>
              </article>
            ))
          ) : (
            <div className="empty-state" style={{ padding: '28px 12px', textAlign: 'center' }}>
              <h4>No tasks found</h4>
              <p>Try a different search term or status filter.</p>
            </div>
          )}
        </div>
      </section>

      <p className="demo-notice">
        Frontend demonstration only. Tasks are temporary sample data and are not saved to the backend.
      </p>
    </section>
  )
}

// MEETINGS PAGE
function MeetingsPage() {
  const meetings = [
    { title: 'Weekly Team Meeting', date: '2026-12-04', time: '10:00 AM', location: 'Conference Room A', status: 'Upcoming' },
    { title: 'Project Progress Review', date: '2026-12-05', time: '02:00 PM', location: 'Online Meeting', status: 'Upcoming' },
    { title: 'Business Strategy Discussion', date: '2026-12-08', time: '11:30 AM', location: 'Conference Room B', status: 'Scheduled' },
  ]

  return (
    <section className="module-page">
      <PageHeading
        title="Meetings"
        description="View your team's meetings and upcoming schedules."
      />

      <div className="stats-grid">
        <MetricCard icon="▣" label="Total Meetings" value="12" note="Sample meeting records" color="purple" />
        <MetricCard icon="◷" label="Upcoming" value="05" note="Meetings scheduled" color="blue" />
        <MetricCard icon="✓" label="Completed" value="07" note="Previous meetings" color="green" />
        <MetricCard icon="♧" label="Participants" value="24" note="Sample participants" color="orange" />
      </div>

      <section className="content-card module-table-card">
        <div className="card-heading">
          <div>
            <h3>Upcoming Meetings</h3>
            <p>Your scheduled team meetings</p>
          </div>
          <span className="small-tag">SAMPLE DATA</span>
        </div>

        <div className="module-list">
          {meetings.map((meeting) => (
            <article className="module-list-item" key={meeting.title}>
              <div className="list-icon blue">▣</div>
              <div className="list-main">
                <h4>{meeting.title}</h4>
                <p>{meeting.date} · {meeting.time}</p>
                <span>{meeting.location}</span>
              </div>
              <span className="status-badge upcoming">{meeting.status}</span>
            </article>
          ))}
        </div>
      </section>
      <p className="demo-notice">Meeting information is sample data. Meeting APIs are not connected yet.</p>
    </section>
  )
}

// KPI AND PERFORMANCE PAGE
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

      <p className="demo-notice">Performance figures are illustrative sample values, not live analytics.</p>
    </section>
  )
}

// FINANCE PAGE
function FinancePage() {
  const transactions = [
    { name: 'Client Project Payment', category: 'Income', date: '2026-12-01', amount: '+ PKR 45,000', type: 'income' },
    { name: 'Office Supplies', category: 'Expense', date: '2026-11-29', amount: '- PKR 8,500', type: 'expense' },
    { name: 'Service Subscription', category: 'Expense', date: '2026-11-27', amount: '- PKR 3,000', type: 'expense' },
    { name: 'Consulting Payment', category: 'Income', date: '2026-11-25', amount: '+ PKR 28,000', type: 'income' },
  ]

  return (
    <section className="module-page">
      <PageHeading
        title="Financial Management"
        description="Review your business income, expenses and financial position."
      />

      <div className="stats-grid">
        <MetricCard icon="$" label="Total Revenue" value="PKR 85K" note="Sample revenue" color="green" />
        <MetricCard icon="↘" label="Total Expenses" value="PKR 32K" note="Sample expenses" color="orange" />
        <MetricCard icon="◈" label="Net Balance" value="PKR 53K" note="Revenue minus expenses" color="purple" />
        <MetricCard icon="↗" label="Monthly Growth" value="12%" note="Illustrative growth" color="blue" />
      </div>

      <section className="content-card module-table-card">
        <div className="card-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Example income and expense records</p>
          </div>
          <span className="small-tag">SAMPLE DATA</span>
        </div>

        <div className="module-list">
          {transactions.map((transaction) => (
            <article className="module-list-item" key={transaction.name}>
              <div className={`list-icon ${transaction.type}`}>
                {transaction.type === 'income' ? '↗' : '↘'}
              </div>
              <div className="list-main">
                <h4>{transaction.name}</h4>
                <p>{transaction.category} · {transaction.date}</p>
              </div>
              <strong className={`transaction-amount ${transaction.type}`}>
                {transaction.amount}
              </strong>
            </article>
          ))}
        </div>
      </section>

      <p className="demo-notice">Financial figures are sample values. No real financial records are connected.</p>
    </section>
  )
}

// DOCUMENTS PAGE
function DocumentsPage() {
  const documents = [
    { name: 'Business Proposal.pdf', category: 'Business', date: '2026-12-01', status: 'Approved', icon: '▤' },
    { name: 'Monthly Sales Report.xlsx', category: 'Reports', date: '2026-11-28', status: 'Pending', icon: '▦' },
    { name: 'Team Meeting Notes.docx', category: 'Meetings', date: '2026-11-25', status: 'Approved', icon: '▤' },
    { name: 'Project Requirements.pdf', category: 'Projects', date: '2026-11-20', status: 'Review', icon: '▤' },
  ]

  return (
    <section className="module-page">
      <PageHeading
        title="Documents"
        description="Organize and review important business documents."
      />

      <div className="stats-grid">
        <MetricCard icon="▤" label="Total Documents" value="24" note="Sample document records" color="purple" />
        <MetricCard icon="✓" label="Approved" value="16" note="Approved documents" color="green" />
        <MetricCard icon="◷" label="Pending Review" value="05" note="Awaiting review" color="orange" />
        <MetricCard icon="▦" label="Categories" value="04" note="Document categories" color="blue" />
      </div>

      <section className="content-card module-table-card">
        <div className="card-heading">
          <div>
            <h3>Recent Documents</h3>
            <p>Example documents in your workspace</p>
          </div>
          <span className="small-tag">SAMPLE DATA</span>
        </div>

        <div className="module-list">
          {documents.map((document) => (
            <article className="module-list-item" key={document.name}>
              <div className="list-icon purple">{document.icon}</div>
              <div className="list-main">
                <h4>{document.name}</h4>
                <p>{document.category} · Updated {document.date}</p>
              </div>
              <span className={`status-badge ${document.status.toLowerCase()}`}>
                {document.status}
              </span>
            </article>
          ))}
        </div>
      </section>

      <p className="demo-notice">These are example document records. File upload and storage are not connected yet.</p>
    </section>
  )
}

// NOTIFICATIONS PAGE
function NotificationsPage() {
  const notifications = [
    { title: 'New task assigned', detail: 'A monthly report task has been assigned to Employee #5.', time: 'Today · 09:30 AM', icon: '✓', color: 'purple' },
    { title: 'Meeting scheduled', detail: 'A weekly team meeting has been scheduled.', time: 'Yesterday · 02:15 PM', icon: '▣', color: 'blue' },
    { title: 'Performance update', detail: 'The sample team performance score has been updated.', time: 'Yesterday · 11:00 AM', icon: '↗', color: 'green' },
    { title: 'Document awaiting review', detail: 'A sales report is waiting for approval.', time: 'Nov 29 · 10:00 AM', icon: '▤', color: 'orange' },
  ]

  return (
    <section className="module-page">
      <PageHeading
        title="Notifications"
        description="Stay updated with important workspace activity."
      />

      <div className="stats-grid">
        <MetricCard icon="♧" label="Total Notifications" value="12" note="Sample notifications" color="purple" />
        <MetricCard icon="●" label="Unread" value="04" note="Awaiting attention" color="blue" />
        <MetricCard icon="✓" label="Read" value="08" note="Previously viewed" color="green" />
        <MetricCard icon="!" label="Important" value="02" note="Priority updates" color="orange" />
      </div>

      <section className="content-card module-table-card">
        <div className="card-heading">
          <div>
            <h3>Recent Activity</h3>
            <p>Latest example workspace notifications</p>
          </div>
          <span className="small-tag">DEMO</span>
        </div>

        <div className="module-list">
          {notifications.map((notification) => (
            <article className="module-list-item notification-item" key={notification.title}>
              <div className={`list-icon ${notification.color}`}>{notification.icon}</div>
              <div className="list-main">
                <h4>{notification.title}</h4>
                <p>{notification.detail}</p>
                <span>{notification.time}</span>
              </div>
              <span className="notification-dot"></span>
            </article>
          ))}
        </div>
      </section>

      <p className="demo-notice">Notifications are sample records. Live notifications are not connected.</p>
    </section>
  )
}

// REPORTS PAGE
function ReportsPage() {
  const reportData = [
    { name: 'Task Completion Report', detail: 'Task progress and completion summary', date: '2026-12-01', type: 'Tasks' },
    { name: 'Financial Summary Report', detail: 'Example revenue and expense overview', date: '2026-11-30', type: 'Finance' },
    { name: 'Team Performance Report', detail: 'Sample employee performance indicators', date: '2026-11-28', type: 'Performance' },
  ]

  return (
    <section className="module-page">
      <PageHeading
        title="Reports"
        description="Review business summaries and performance reports."
      />

      <div className="stats-grid">
        <MetricCard icon="▥" label="Total Reports" value="18" note="Sample report records" color="purple" />
        <MetricCard icon="✓" label="Generated" value="14" note="Example completed reports" color="green" />
        <MetricCard icon="◷" label="Pending" value="04" note="Example pending reports" color="orange" />
        <MetricCard icon="▦" label="Report Types" value="05" note="Available categories" color="blue" />
      </div>

      <section className="content-card module-table-card">
        <div className="card-heading">
          <div>
            <h3>Available Reports</h3>
            <p>Example business reports</p>
          </div>
          <span className="small-tag">SAMPLE DATA</span>
        </div>

        <div className="module-list">
          {reportData.map((report) => (
            <article className="module-list-item" key={report.name}>
              <div className="list-icon purple">▥</div>
              <div className="list-main">
                <h4>{report.name}</h4>
                <p>{report.detail}</p>
                <span>{report.type} · {report.date}</span>
              </div>
              <span className="status-badge approved">Available</span>
            </article>
          ))}
        </div>
      </section>

      <p className="demo-notice">Report records are illustrative. Report generation and downloads are not connected yet.</p>
    </section>
  )
}

// DASHBOARD PAGE
function Dashboard({ role, onLogout }) {
  const location = useLocation()
  const currentPath = location.pathname.split('/')[2] || 'overview'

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
    tasks: <TasksPage />,
    meetings: <MeetingsPage />,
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
          <span>
            BizTrack<span className="brand-highlight">360</span>
          </span>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">{role.charAt(0)}</div>

          <div className="profile-info">
            <strong>Demo User</strong>
            <span>{role}</span>
          </div>

          <button
            className="logout-button"
            onClick={onLogout}
            title="Sign out"
          >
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
            <span className="sample-badge">DEMO DATA</span>
            <div className="topbar-avatar">{role.charAt(0)}</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Welcome, {role}!</h2>
            <p>Here is an overview of your business workspace.</p>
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
          BizTrack360 · Frontend demonstration · Sample data only
        </p>
      </main>
    </div>
  )
}

// APP ROUTING
function AppContent() {
  const [currentRole, setCurrentRole] = useState('')
  const navigate = useNavigate()

  function handleLogin(role) {
    setCurrentRole(role)
    navigate('/dashboard')
  }

  function handleLogout() {
    setCurrentRole('')
    navigate('/login')
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={<LoginPage onLogin={handleLogin} />}
      />

      <Route
        path="/dashboard/*"
        element={
          currentRole ? (
            <Dashboard role={currentRole} onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App

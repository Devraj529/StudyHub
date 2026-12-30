const icons = {
  cap: '<path d="m2 9 10-5 10 5-10 5L2 9zm4 2v5c3 3 9 3 12 0v-5m4-2v6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8m-8 4h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-14 5h2m5 0h2"/>',
  tasks: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
  settings: '<path d="M10 3h4l.6 2.5 2 .9 2.3-1.2 2 3.5-1.8 1.7v2.3l1.8 1.7-2 3.5-2.3-1.2-2 .9-.6 2.4h-4l-.6-2.4-2-.9-2.3 1.2-2-3.5 1.8-1.7v-2.3L3.1 9l2-3.5 2.3 1.2 2-.9z"/><circle cx="12" cy="11.5" r="2.6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
  down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 6 6 6-6 6"/>', left: '<path d="m15 6-6 6 6 6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>', diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z"/>',
  chart: '<path d="M3 17l6-6 4 4 7-9m-6 0h6v6"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>',
  calculator: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6m-6 5h.1m5.9 0h.1M9 17h.1m5.9 0h.1"/>',
  pen: '<path d="m13 6 5 5M4 20l1-5L16 4a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L9 19z"/>',
  trash: '<path d="M3 6h18m-15 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7"/>',
  check: '<path d="m5 12 4 4L19 6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const icon = (name) => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.book}</svg>`;
const $ = (selector) => document.querySelector(selector);
const root = $('#root');
const modal = $('#modal');
const drawer = $('#mobile-nav');
const storageKey = 'studyhub.workspace.v1';
const pages = {
  dashboard: ['Dashboard', 'grid'], courses: ['My Courses', 'book'], assignments: ['Assignments', 'file'],
  calendar: ['Calendar', 'calendar'], tasks: ['My Tasks', 'tasks'], profile: ['Profile', 'user'], settings: ['Settings', 'settings']
};
const courseStyles = { purple: 'code', blue: 'calculator', green: 'pen' };
const priorities = ['High', 'Medium', 'Low'];
const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const fromKey = (key) => new Date(`${key}T00:00:00`);
const today = () => dateKey(new Date());
const relativeDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return dateKey(date);
};
const formatDate = (date, options) => (typeof date === 'string' ? fromKey(date) : date).toLocaleDateString('en-US', options);
const shortDate = (date) => formatDate(date, { month: 'short', day: 'numeric' });

// Escape user-entered text before inserting it into any HTML template.
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function demoRecords() {
  return {
    courses: [
      { id: 'dc1', name: 'Web Development', description: 'Build modern, responsive websites.', progress: 75, color: 'purple', demo: true },
      { id: 'dc2', name: 'Data Structures', description: 'Explore core algorithms and data structures.', progress: 58, color: 'blue', demo: true },
      { id: 'dc3', name: 'UI/UX Design', description: 'Design intuitive digital experiences.', progress: 90, color: 'green', demo: true }
    ],
    assignments: [
      ['Responsive Layout Project', 'Web Development', 2, 'High', false],
      ['Binary Trees Problem Set', 'Data Structures', 5, 'Medium', false],
      ['Wireframe Submission', 'UI/UX Design', 8, 'Low', false],
      ['Accessibility Reading', 'Web Development', -2, 'Medium', false],
      ['Design Principles Quiz', 'UI/UX Design', -4, 'Low', true]
    ].map(([title, subject, offset, priority, done], index) => ({ id: `da${index}`, title, subject, date: relativeDate(offset), priority, done, demo: true })),
    tasks: [
      ['Review lecture notes', 0, 'High', false], ['Read chapter 4', 1, 'Medium', false], ['Organize study materials', 0, 'Low', true],
      ['Outline next project', -1, 'Medium', true], ['Review course syllabus', -2, 'Low', true]
    ].map(([title, offset, priority, done], index) => ({ id: `dt${index}`, title, date: relativeDate(offset), priority, done, demo: true }))
  };
}

function emptyWorkspace() {
  return { courses: [], assignments: [], tasks: [], profile: { name: 'Alex Morgan', email: '', college: '', branch: '', customized: false }, settings: { dark: true, notifications: true } };
}

function toast(message, error = false) {
  const item = document.createElement('div');
  item.className = `toast${error ? ' error' : ''}`;
  item.innerHTML = `${icon(error ? 'info' : 'check')}<span>${escapeHtml(message)}</span>`;
  $('#toasts').append(item);
  setTimeout(() => item.remove(), 4200);
}

function saveWorkspace(workspace) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(workspace));
    return true;
  } catch {
    toast('Browser storage is unavailable. Changes only last until you leave this page.', true);
    return false;
  }
}

function loadWorkspace() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && ['courses', 'assignments', 'tasks'].every((key) => Array.isArray(saved[key]))) {
      const defaults = emptyWorkspace();
      return { ...saved, profile: { ...defaults.profile, ...saved.profile }, settings: { ...defaults.settings, ...saved.settings } };
    }
  } catch {
    toast('Saved data could not be loaded. Showing the demo workspace.', true);
    return { ...emptyWorkspace(), ...demoRecords() };
  }
  const initial = { ...emptyWorkspace(), ...demoRecords() };
  saveWorkspace(initial);
  return initial;
}

let state = loadWorkspace();
let page = 'dashboard';
let selectedDay = today();
let month = new Date();
let waterRipples = false;
const filters = { assignments: 'all', tasks: 'all' };
let modalSubmit;
let modalTrigger;

const btn = (label, attrs, glyph, style = '') => `<button type="button" class="btn ${style}" ${attrs}>${glyph ? icon(glyph) : ''}${label}</button>`;
const iconBtn = (label, attrs, glyph, extra = '') => `<button class="icon-btn ${extra}" type="button" aria-label="${label}" title="${label}" ${attrs}>${icon(glyph)}</button>`;
const textBtn = (label, attrs, glyph = 'arrow') => `<button class="text-btn" type="button" ${attrs}>${label}${icon(glyph)}</button>`;
const badge = (item) => item.demo ? '<span class="demo">Demo</span>' : '';
const tile = (glyph, tone = 'purple', small = false) => `<span class="tile tone ${tone}${small ? ' sm' : ''}">${icon(glyph)}</span>`;
const empty = (message, extra = '') => `<p class="empty ${extra}">${message}</p>`;
const priorityBadge = (priority) => `<span class="priority ${priority.toLowerCase()}">${priority}</span>`;
const avatar = () => `<span class="avatar" aria-hidden="true">${escapeHtml(state.profile.name.trim().split(/\s+/).slice(0, 2).map((word) => [...word][0]).join('').toUpperCase())}</span>`;
const overdue = (item) => !item.done && item.date < today();
const status = (item) => item.done ? 'Completed' : overdue(item) ? 'Overdue' : 'Pending';
const checkButton = (item, group) => `<button type="button" class="check-btn" data-action="toggle" data-group="${group}" data-id="${escapeHtml(item.id)}" aria-label="Mark ${escapeHtml(item.title)} ${item.done ? 'pending' : 'completed'}" aria-pressed="${item.done}">${item.done ? icon('check') : ''}</button>`;

function sidebar(mobile = false) {
  const navButton = ([key, [label, glyph]]) => `<button type="button" data-page="${key}" ${key === page ? 'aria-current="page"' : ''}>${icon(glyph)}${label}</button>`;
  const links = Object.entries(pages);
  const hasDemo = ['courses', 'assignments', 'tasks'].some((key) => state[key].some((item) => item.demo));
  return `<div class="sidebar-inner">
    <button type="button" class="brand" data-page="dashboard"><span class="brand-mark">${icon('cap')}</span><span><span class="brand-name">STUDYHUB</span><small>Student Workspace</small></span></button>
    ${mobile ? iconBtn('Close navigation', 'data-action="close-drawer"', 'close', 'close-drawer') : ''}
    <nav class="nav" aria-label="${mobile ? 'Mobile' : 'Main'} navigation"><div class="nav-label">WORKSPACE</div>${links.slice(0, 5).map(navButton).join('')}
    <div class="nav-label account">ACCOUNT</div>${links.slice(5).map(navButton).join('')}</nav>
    <div class="sidebar-bottom"><button class="workspace-status" data-page="settings" type="button">${tile('spark', 'purple', true)}<span><strong>${hasDemo ? 'Demo workspace' : 'Your workspace'}</strong><small>${hasDemo ? 'Manage sample data' : 'Manage preferences'}</small></span>${icon('right')}</button></div>
  </div>`;
}

$('#topbar').innerHTML = `${iconBtn('Open navigation', 'data-action="open-drawer" aria-controls="mobile-nav" aria-expanded="false"', 'menu', 'menu')}
  <h1 id="page-title">Dashboard</h1><div class="header-actions">
  <div class="search-wrap" role="search"><label class="search-field" for="search">${icon('search')}<input id="search" type="search" placeholder="Search courses, assignments…" aria-label="Search courses and assignments" aria-controls="search-results" autocomplete="off"><kbd aria-hidden="true">/</kbd></label><div class="popover" id="search-results" hidden></div></div>
  <div style="position:relative"><button type="button" class="icon-btn" data-action="notifications" aria-label="Notifications" aria-controls="notifications" aria-expanded="false">${icon('bell')}<span class="unread" hidden></span></button><section class="popover" id="notifications" hidden></section></div>
  <button type="button" class="top-profile" data-page="profile" aria-label="Open profile"></button></div>`;

function syncShell() {
  document.documentElement.dataset.theme = state.settings.dark ? 'dark' : 'light';
  $('#sidebar').innerHTML = sidebar();
  $('#page-title').textContent = pages[page][0];
  $('.top-profile').innerHTML = `${avatar()}<span class="profile-label"><strong>${escapeHtml(state.profile.name)}</strong><small>Student</small></span>${icon('down')}`;
  $('.unread').hidden = !state.settings.notifications || !reminders().length;
}

function render() {
  syncShell();
  root.innerHTML = ({ dashboard, courses: coursesPage, assignments: () => recordsPage('assignments'), tasks: () => recordsPage('tasks'), calendar, profile, settings })[page]();
  if (page === 'dashboard') {
    $('.dashboard-rail').append($('#studyhub-water-template').content.cloneNode(true));
    $('.studyhub-water__input').checked = waterRipples;
  }
}

function navigate(next, filter) {
  if (!pages[next]) return;
  if (filter && next in filters) filters[next] = filter;
  page = next;
  if (drawer.open) drawer.close();
  closePopovers();
  $('#search').value = '';
  render();
  window.scrollTo(0, 0);
  root.focus({ preventScroll: true });
}

function courseCard(course) {
  const color = Object.hasOwn(courseStyles, course.color) ? course.color : 'purple';
  return `<article class="course tone ${color}">
    <div class="course-top">${tile(courseStyles[color], color)}${badge(course)}</div>
    <h3>${escapeHtml(course.name)}</h3><p>${escapeHtml(course.description)}</p>
    <div class="course-bottom"><div class="progress-caption"><span>Course progress</span><strong>${Number(course.progress)}%</strong></div>
    <progress value="${Number(course.progress)}" max="100" aria-label="${escapeHtml(course.name)} progress"></progress>
    ${btn(`View Course ${icon('arrow')}`, `data-action="view" data-group="courses" data-id="${escapeHtml(course.id)}"`)}</div></article>`;
}

function deadline(item, group = 'assignments') {
  return `<button class="deadline" type="button" data-action="${group === 'assignments' ? 'view' : 'edit'}" data-group="${group}" data-id="${escapeHtml(item.id)}">
    <span class="deadline-date"><small>${formatDate(item.date, { month: 'short' })}</small><b>${fromKey(item.date).getDate()}</b></span>
    <span class="deadline-info"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.subject || 'Task')}${item.demo ? ' · Demo' : ''}${item.done ? ' · Completed' : ''}</small></span>${priorityBadge(item.priority)}</button>`;
}

function dashboard() {
  const pending = state.assignments.filter((item) => !item.done).length;
  const completed = state.tasks.filter((item) => item.done).length;
  const average = state.courses.length ? Math.round(state.courses.reduce((sum, item) => sum + item.progress, 0) / state.courses.length) : 0;
  const stats = [
    ['Total Courses', state.courses.length, 'Courses enrolled', 'book', 'purple', 'courses', ''],
    ['Pending Assignments', pending, 'Awaiting completion', 'file', 'blue', 'assignments', 'pending'],
    ['Completed Tasks', completed, `Out of ${state.tasks.length} total tasks`, 'tasks', 'green', 'tasks', 'completed'],
    ['Overall Progress', `${average}%`, 'Average course progress', 'chart', 'pink', 'courses', '']
  ];
  const deadlines = state.assignments.filter((item) => !item.done && !overdue(item)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  return `<section class="hero" aria-labelledby="welcome"><div class="hero-copy">
    <span class="hero-date">${icon('calendar')}${formatDate(new Date(), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
    <h2 id="welcome">Welcome back, ${state.profile.customized ? escapeHtml(state.profile.name.split(/\s+/)[0]) : 'Student'}!</h2><p>Ready to achieve your learning goals today?</p>
    <p class="motivation">${icon('spark')} Small steps today make big strides tomorrow.</p></div>${$('#hero-art').innerHTML}</section>
    <section class="stats" aria-label="Workspace statistics">${stats.map(([label, value, detail, glyph, color, destination, filter]) => `<button type="button" class="stat" data-page="${destination}" data-filter="${filter}">${tile(glyph, color)}<span><span class="stat-label">${label}</span><strong>${value}</strong><small>${detail}</small></span>${icon('diagonal')}</button>`).join('')}</section>
    <div class="dashboard-grid"><div class="stack">
    <section aria-labelledby="overview-courses"><div class="section-head"><div><h2 id="overview-courses">My Courses</h2><p>Pick up where you left off.</p></div>${textBtn('View all courses', 'data-page="courses"')}</div>
    <div class="course-grid">${state.courses.slice(0, 3).map(courseCard).join('') || empty('No courses yet. Open My Courses to add one.', 'panel')}</div></section>
    <section aria-labelledby="overview-tasks"><div class="section-head"><div><h2 id="overview-tasks">My Tasks</h2><p>Keep track of what needs doing.</p></div>${btn('Add Task', 'data-action="add" data-group="tasks"', 'plus', 'primary')}</div>
    <div class="panel task-preview">${state.tasks.slice(0, 3).map((item) => `<div class="task-row">${checkButton(item, 'tasks')}<div class="item-name${item.done ? ' done' : ''}"><strong>${escapeHtml(item.title)}</strong>${badge(item)}<small>${item.date === today() ? 'Due today' : `Due ${shortDate(item.date)}`}</small></div>${priorityBadge(item.priority)}</div>`).join('') || empty('No tasks yet. Add a task to get started.')}</div></section></div>
    <div class="dashboard-rail"><section class="panel deadlines" aria-labelledby="overview-deadlines"><div class="panel-head">${tile('calendar', 'purple', true)}<div><h2 id="overview-deadlines">Upcoming Deadlines</h2><p class="panel-sub">Stay ahead of your assignments.</p></div></div>
    <div class="deadline-list">${deadlines.map((item) => deadline(item)).join('') || empty('No upcoming assignment deadlines.')}</div>
    <div class="deadlines-footer">${textBtn('View calendar', 'data-page="calendar"')}</div></section></div></div>`;
}

function heading(title, description, action = '') {
  return `<div class="section-head page"><div><h2>${title}</h2><p>${description}</p></div>${action}</div>`;
}

function coursesPage() {
  return `${heading('Course library', 'Track your learning and update your progress.', btn('Add Course', 'data-action="add" data-group="courses"', 'plus', 'primary'))}
  <div class="course-grid full-courses">${state.courses.map(courseCard).join('') || empty('No courses yet. Add your first course to get started.', 'panel')}</div>`;
}

function recordsPage(group) {
  const isAssignment = group === 'assignments';
  const name = isAssignment ? 'Assignment' : 'Task';
  const current = filters[group];
  const records = state[group].filter((item) => current === 'all' || (current === 'completed' ? item.done : !item.done));
  return `${heading(isAssignment ? 'Assignment planner' : 'Task list', isAssignment ? 'Manage your coursework and keep deadlines in sight.' : 'Organize your daily study activities.', btn(`Add ${name}`, `data-action="add" data-group="${group}"`, 'plus', 'primary'))}
    <section class="panel" aria-label="${pages[group][0]}"><div class="filters" aria-label="Filter ${group}" role="group">
    ${['all', 'pending', 'completed'].map((filter) => `<button type="button" data-action="filter" data-group="${group}" data-filter="${filter}" aria-pressed="${filter === current}">${filter[0].toUpperCase()}${filter.slice(1)}</button>`).join('')}</div>
    ${records.map((item) => `<article class="record">${checkButton(item, group)}<div class="item-name${item.done ? ' done' : ''}"><strong>${escapeHtml(item.title)}</strong>${badge(item)}${isAssignment ? `<small>${escapeHtml(item.subject)}</small>` : ''}</div>
      <time datetime="${escapeHtml(item.date)}">${shortDate(item.date)}</time>${priorityBadge(item.priority)}<span class="priority ${status(item).toLowerCase()}">${status(item)}</span>
      <div class="record-actions">${iconBtn(`Edit ${name.toLowerCase()}`, `data-action="edit" data-group="${group}" data-id="${escapeHtml(item.id)}"`, 'pen')}${iconBtn(`Delete ${name.toLowerCase()}`, `data-action="delete" data-group="${group}" data-id="${escapeHtml(item.id)}"`, 'trash')}</div></article>`).join('') || empty(`No ${current === 'all' ? '' : `${current} `}${group} to show.`)}</section>`;
}

function calendar() {
  const year = month.getFullYear();
  const index = month.getMonth();
  const offset = new Date(year, index, 1).getDay();
  const length = new Date(year, index + 1, 0).getDate();
  const entries = [...state.assignments.map((item) => ({ item, group: 'assignments' })), ...state.tasks.map((item) => ({ item, group: 'tasks' }))];
  const byDay = new Map();
  for (const entry of entries) {
    if (!byDay.has(entry.item.date)) byDay.set(entry.item.date, []);
    byDay.get(entry.item.date).push(entry);
  }
  const dayButtons = Array.from({ length }, (_, indexInMonth) => {
    const day = indexInMonth + 1;
    const date = dateKey(new Date(year, index, day));
    const items = byDay.get(date) || [];
    return `<button type="button" class="day" data-action="date" data-id="${date}" ${date === today() ? 'aria-current="date"' : ''} aria-pressed="${selectedDay === date}" aria-label="${formatDate(date, { dateStyle: 'full' })}${items.length ? `, ${items.length} scheduled` : ''}">${day}
      <span class="day-dots" aria-hidden="true">${items.some((entry) => entry.group === 'assignments') ? '<i></i>' : ''}${items.some((entry) => entry.group === 'tasks') ? '<i class="task-dot"></i>' : ''}</span></button>`;
  }).join('');
  return `${heading('Study calendar', 'See assignments and study tasks by the day.')}
    <div class="calendar-layout"><section class="panel" aria-label="Monthly calendar"><div class="calendar-head"><h2>${formatDate(month, { month: 'long', year: 'numeric' })}</h2><div class="calendar-controls">
    ${btn('Today', 'data-action="month-today"')}${iconBtn('Previous month', 'data-action="month-prev"', 'left')}${iconBtn('Next month', 'data-action="month-next"', 'right')}</div></div>
    <div class="calendar-grid">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => `<span class="weekday">${day}</span>`).join('')}${'<span aria-hidden="true"></span>'.repeat(offset)}${dayButtons}</div>
    <div class="calendar-key"><span class="day-dots"><i></i></span> Assignment <span class="day-dots"><i class="task-dot"></i></span> Task</div></section>
    <section class="panel agenda" aria-label="Selected date agenda"><h2>${formatDate(selectedDay, { weekday: 'short', month: 'long', day: 'numeric' })}</h2><p class="panel-sub">Scheduled for this day</p>${(byDay.get(selectedDay) || []).map(({ item, group }) => deadline(item, group)).join('') || empty('Nothing scheduled for this date.')}</section></div>`;
}

function profile() {
  const { name, email, college, branch } = state.profile;
  return `${heading('Student profile', 'Manage your personal and academic details.', btn('Edit Profile', 'data-action="edit-profile"', 'pen', 'primary'))}
    <section class="panel profile-panel"><div class="profile-intro">${avatar()}<div><h2>${escapeHtml(name)}</h2><p class="panel-sub">Student</p></div></div>
    <dl class="profile-fields">${[['Student name', name], ['Email', email], ['College', college], ['Course / Branch', branch]].map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value || 'Not set')}</dd></div>`).join('')}</dl></section>`;
}

function settings() {
  return `${heading('Workspace settings', 'Personalize STUDYHUB and manage what is stored in this browser.')}
    <div class="stack settings-panel"><section class="panel"><h2>Preferences</h2>
    <label class="setting"><span><strong>Dark theme</strong><small>Turn off to use the light theme.</small></span><input type="checkbox" data-setting="dark" ${state.settings.dark ? 'checked' : ''}></label>
    <label class="setting"><span><strong>Deadline notifications</strong><small>Show in-app reminders for overdue items and items due in the next seven days.</small></span><input type="checkbox" data-setting="notifications" ${state.settings.notifications ? 'checked' : ''}></label></section>
    <section class="panel"><h2>Saved data</h2>
    <div class="setting"><div><strong>Reset demo data</strong><small>Replace only the sample courses, assignments, and tasks.</small></div>${btn('Reset demo data', 'data-action="reset-demo"')}</div>
    <div class="setting"><div><strong>Remove demo data</strong><small>Keep your own records and remove the examples.</small></div>${btn('Remove demo data', 'data-action="remove-demo"')}</div>
    <div class="setting"><div><strong>Clear saved application data</strong><small>Delete all records and restore default preferences on this browser.</small></div>${btn('Clear saved data', 'data-action="clear"', 'trash', 'danger')}</div></section></div>`;
}

function reminders() {
  return ['assignments', 'tasks'].flatMap((group) => state[group].filter((item) => !item.done && item.date <= relativeDate(7)).map((item) => ({ item, group }))).sort((a, b) => a.item.date.localeCompare(b.item.date));
}

function showNotifications() {
  const panel = $('#notifications');
  const shouldOpen = panel.hidden;
  closePopovers();
  if (!shouldOpen) return;
  const entries = reminders();
  panel.innerHTML = `<h2>Notifications</h2>${!state.settings.notifications ? '<p>Deadline reminders are off. You can turn them on in Settings.</p>' : entries.length ? entries.map(({ item, group }) => `<button type="button" data-action="${group === 'assignments' ? 'view' : 'edit'}" data-group="${group}" data-id="${escapeHtml(item.id)}">${escapeHtml(item.title)}<small>${overdue(item) ? 'Overdue' : 'Due'} · ${shortDate(item.date)}</small></button>`).join('') : '<p>No deadline reminders right now.</p>'}`;
  $('.topbar [data-action="notifications"]').setAttribute('aria-expanded', 'true');
  panel.hidden = false;
}

function closePopovers() {
  $('#search-results').hidden = true;
  $('#notifications').hidden = true;
  $('.topbar [data-action="notifications"]').setAttribute('aria-expanded', 'false');
}

function showSearchResults() {
  const query = $('#search').value.trim().toLowerCase();
  closePopovers();
  if (!query) return;
  const results = [
    ...state.courses.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(query)).map((item) => ({ item, group: 'courses', title: item.name, label: 'Course' })),
    ...state.assignments.filter((item) => `${item.title} ${item.subject}`.toLowerCase().includes(query)).map((item) => ({ item, group: 'assignments', title: item.title, label: 'Assignment' }))
  ];
  const panel = $('#search-results');
  panel.innerHTML = `<h2>Search results</h2>${results.map(({ item, group, title, label }) => `<button type="button" data-action="view" data-group="${group}" data-id="${escapeHtml(item.id)}">${escapeHtml(title)}<small>${label}${item.demo ? ' · Demo' : ''}</small></button>`).join('') || '<p>No matching courses or assignments.</p>'}`;
  panel.hidden = false;
}

// Native dialogs handle focus trapping and Escape. All editable records use the same form flow.
function openModal(title, body, submit, submitLabel = 'Save changes', destructive = false) {
  if (!modal.open) modalTrigger = document.activeElement;
  modalSubmit = submit;
  modal.innerHTML = `<div class="modal-head"><h2 id="dialog-title">${title}</h2>${iconBtn('Close dialog', 'data-action="close-modal"', 'close')}</div>
    <form><div class="${submit && !destructive ? 'form-fields' : 'modal-body'}">${body}</div>
    ${submit ? `<div class="modal-actions">${btn('Cancel', 'data-action="close-modal"')}<button type="submit" class="btn ${destructive ? 'danger' : 'primary'}">${submitLabel}</button></div>` : ''}</form>`;
  if (!modal.open) modal.showModal();
  const focusTarget = modal.querySelector(destructive ? '.modal-actions button' : 'input, textarea, select, button[data-action="close-modal"]');
  const firstField = modal.querySelector('.form-fields input, .form-fields textarea, .form-fields select');
  (firstField || focusTarget)?.focus();
}

modal.addEventListener('close', () => {
  if (modalTrigger?.isConnected && !modalTrigger.closest('[hidden]')) modalTrigger.focus();
  else if (document.activeElement === document.body) root.focus({ preventScroll: true });
  modalTrigger = null;
});
modal.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!modalSubmit) return;
  const values = Object.fromEntries([...new FormData(event.target)].map(([key, value]) => [key, value.trim()]));
  const blankField = [...event.target.elements].find((field) => field.required && !String(field.value).trim());
  if (blankField) {
    toast('Please fill in all required fields.', true);
    blankField.focus();
    return;
  }
  modalSubmit(values);
});
let lastValidationToast = 0;
modal.addEventListener('invalid', () => {
  if (Date.now() - lastValidationToast > 1000) {
    toast('Check the highlighted fields and try again.', true);
    lastValidationToast = Date.now();
  }
}, true);

const input = (label, name, value, attrs = '', type = 'text') => `<label>${label}<input name="${name}" type="${type}" value="${escapeHtml(value)}" ${attrs}></label>`;
const createId = () => globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
const recordName = (group) => ({ courses: 'Course', assignments: 'Assignment', tasks: 'Task' })[group];

function commit(message) {
  if (saveWorkspace(state)) toast(message);
  render();
}

function editRecord(group, item) {
  const title = recordName(group);
  const fields = group === 'courses'
    ? `${input('Course name', 'name', item?.name, 'required maxlength="80"')}<label>Description<textarea name="description" rows="3" required maxlength="180">${escapeHtml(item?.description)}</textarea></label>
      ${input('Progress (%)', 'progress', item?.progress ?? 0, 'required min="0" max="100" step="1"', 'number')}`
    : `${input(`${title} title`, 'title', item?.title, 'required maxlength="100"')}
      ${group === 'assignments' ? `${input('Subject', 'subject', item?.subject, 'required maxlength="80" list="subject-options"')}<datalist id="subject-options">${state.courses.map((course) => `<option value="${escapeHtml(course.name)}"></option>`).join('')}</datalist>` : ''}
      ${input('Due date', 'date', item?.date || today(), 'required min="1900-01-01" max="9999-12-31"', 'date')}
      <label>Priority<select name="priority">${priorities.map((priority) => `<option ${priority === (item?.priority || 'Medium') ? 'selected' : ''}>${priority}</option>`).join('')}</select></label>`;
  openModal(`${item ? 'Edit' : 'Add'} ${title}`, fields, (values) => {
    const base = item || { id: createId(), demo: false, ...(group === 'courses' ? { color: Object.keys(courseStyles)[state.courses.length % 3] } : { done: false }) };
    if (group === 'courses') values.progress = Number(values.progress);
    const updated = { ...base, ...values };
    if (item) state[group] = state[group].map((record) => record.id === item.id ? updated : record);
    else {
      state[group].unshift(updated);
      if (group in filters) filters[group] = 'all';
    }
    modal.close();
    commit(`${title} ${item ? 'updated' : 'added'}.`);
  }, item ? 'Save changes' : `Add ${title.toLowerCase()}`);
}

function viewRecord(group, item) {
  const title = group === 'courses' ? item.name : item.title;
  const identity = `data-group="${group}" data-id="${escapeHtml(item.id)}"`;
  const details = group === 'courses'
    ? `<p>${escapeHtml(item.description)} ${badge(item)}</p><div class="tone" style="margin-top:15px"><div class="progress-caption"><span>Course progress</span><strong>${Number(item.progress)}%</strong></div><progress value="${Number(item.progress)}" max="100" aria-label="Course progress"></progress></div>`
    : `<p>${escapeHtml(item.subject)} ${badge(item)}</p><p style="margin-top:10px">Due ${formatDate(item.date, { dateStyle: 'long' })} · ${escapeHtml(item.priority)} priority · ${status(item)}</p>`;
  openModal(escapeHtml(title), `${details}<div class="modal-actions">${btn('Delete', `data-action="delete" ${identity}`, 'trash', 'danger push')}
    ${group === 'assignments' ? btn(item.done ? 'Mark pending' : 'Complete', `data-action="toggle" ${identity}`, 'check') : ''}${btn('Edit', `data-action="edit" ${identity}`, 'pen', 'primary')}</div>`);
}

function confirmAction(title, message, label, action, success) {
  openModal(title, `<p>${message}</p>`, () => {
    action();
    modal.close();
    commit(success);
  }, label, true);
}

function editProfile() {
  const { name, email, college, branch } = state.profile;
  openModal('Edit Profile', `${input('Student name', 'name', name, 'required maxlength="60"')}${input('Email', 'email', email, 'required maxlength="120"', 'email')}${input('College name', 'college', college, 'maxlength="100"')}${input('Course / Branch', 'branch', branch, 'maxlength="100"')}`, (values) => {
    state.profile = { ...values, customized: true };
    modal.close();
    commit('Profile updated.');
  });
}

// Route actions through one listener so newly rendered buttons remain interactive.
document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!event.target.closest('.search-wrap, #notifications, [data-action="notifications"]')) closePopovers();
  if (!button) return;
  const { page: destination, action, group, id, filter } = button.dataset;
  if (destination) return navigate(destination, filter || (destination in filters ? 'all' : undefined));
  const item = state[group]?.find((record) => record.id === id);
  switch (action) {
    case 'open-drawer':
      drawer.innerHTML = sidebar(true);
      drawer.showModal();
      button.setAttribute('aria-expanded', 'true');
      drawer.querySelector('.close-drawer').focus();
      break;
    case 'close-drawer': drawer.close(); break;
    case 'close-modal': modal.close(); break;
    case 'notifications': showNotifications(); break;
    case 'add': editRecord(group); break;
    case 'edit': if (item) editRecord(group, item); break;
    case 'view': if (item) viewRecord(group, item); break;
    case 'delete':
      if (item) confirmAction(`Delete ${recordName(group).toLowerCase()}?`, `“${escapeHtml(item.name || item.title)}” will be permanently removed.`, 'Delete', () => { state[group] = state[group].filter((record) => record.id !== id); }, `${recordName(group)} deleted.`);
      break;
    case 'toggle':
      if (!item) break;
      item.done = !item.done;
      if (modal.open) modal.close();
      commit(item.done ? 'Marked as completed.' : 'Marked as pending.');
      ([...root.querySelectorAll('[data-action="toggle"]')].find((control) => control.dataset.id === id) || root).focus({ preventScroll: true });
      break;
    case 'filter':
      filters[group] = filter;
      render();
      root.querySelector('[data-action="filter"][aria-pressed="true"]')?.focus({ preventScroll: true });
      break;
    case 'month-prev':
    case 'month-next':
    case 'month-today':
      month = action === 'month-today' ? new Date() : new Date(month.getFullYear(), month.getMonth() + (action === 'month-next' ? 1 : -1), 1);
      selectedDay = dateKey(month);
      render();
      root.querySelector(`[data-action="${action}"]`)?.focus({ preventScroll: true });
      break;
    case 'date':
      selectedDay = id;
      render();
      root.querySelector('.day[aria-pressed="true"]')?.focus({ preventScroll: true });
      break;
    case 'edit-profile': editProfile(); break;
    case 'remove-demo':
    case 'reset-demo': {
      const reset = action === 'reset-demo';
      confirmAction(`${reset ? 'Reset' : 'Remove'} demo data?`, `This ${reset ? 'replaces the sample records with fresh examples' : 'removes all sample records'}. Your own data will not change.`, reset ? 'Reset demo data' : 'Remove demo data', () => {
        const demo = demoRecords();
        for (const key of Object.keys(demo)) state[key] = [...state[key].filter((record) => !record.demo), ...(reset ? demo[key] : [])];
      }, reset ? 'Demo data reset.' : 'Demo data removed.');
      break;
    }
    case 'clear':
      confirmAction('Clear all saved data?', 'Your courses, assignments, tasks, profile, and settings will be reset. This cannot be undone.', 'Clear saved data', () => { state = emptyWorkspace(); filters.assignments = 'all'; filters.tasks = 'all'; }, 'Saved workspace data cleared.');
      break;
  }
});

drawer.addEventListener('click', (event) => { if (event.target === drawer) drawer.close(); });
drawer.addEventListener('close', () => $('.menu').setAttribute('aria-expanded', 'false'));
window.matchMedia('(min-width: 1011px)').addEventListener('change', (event) => { if (event.matches && drawer.open) drawer.close(); });

root.addEventListener('change', (event) => {
  if (event.target.matches('.studyhub-water__input')) {
    waterRipples = event.target.checked;
    return;
  }
  const key = event.target.dataset.setting;
  if (!key) return;
  state.settings[key] = event.target.checked;
  commit('Preference saved.');
  root.querySelector(`[data-setting="${key}"]`)?.focus({ preventScroll: true });
});
$('#search').addEventListener('input', showSearchResults);
$('#search').addEventListener('focus', showSearchResults);
$('#search').addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === 'ArrowDown') && !$('#search-results').hidden) {
    event.preventDefault();
    const first = $('#search-results button');
    if (event.key === 'Enter') first?.click();
    else first?.focus();
  }
});
document.addEventListener('keydown', (event) => {
  if (modal.open || drawer.open) return;
  if (event.key === '/' && !event.target.closest('input, textarea, select') && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    $('#search').focus();
  }
  if (event.key === 'Escape') {
    if (!$('#notifications').hidden) $('.topbar [data-action="notifications"]').focus();
    else if (!$('#search-results').hidden) $('#search').focus();
    closePopovers();
  }
});
render();

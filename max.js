const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const STORAGE_KEY = "worksphere-demo-v1";

const seed = {
  employees: [
    { id: 101, name: "Olivia Rhye", email: "olivia.rhye@worksphere.com", department: "Design", role: "Senior Product Designer", manager: "Sophia Chen", joined: "2022-04-18", status: "Active", skills: "Figma, UX Research", color: "avatar-purple" },
    { id: 102, name: "Phoenix Baker", email: "phoenix.baker@worksphere.com", department: "Engineering", role: "Frontend Developer", manager: "Marcus Lee", joined: "2023-01-09", status: "Active", skills: "JavaScript, React", color: "avatar-green" },
    { id: 103, name: "Lana Steiner", email: "lana.steiner@worksphere.com", department: "Marketing", role: "Marketing Manager", manager: "Sophia Chen", joined: "2021-08-23", status: "Active", skills: "SEO, Content", color: "avatar-orange" },
    { id: 104, name: "Demi Wilkinson", email: "demi.wilkinson@worksphere.com", department: "Engineering", role: "Software Engineer", manager: "Marcus Lee", joined: "2024-02-12", status: "Active", skills: "Python, APIs", color: "avatar-blue" },
    { id: 105, name: "Candice Wu", email: "candice.wu@worksphere.com", department: "Human Resources", role: "HR Business Partner", manager: "Sophia Chen", joined: "2022-11-01", status: "On leave", skills: "Recruitment, HRIS", color: "avatar-pink" },
    { id: 106, name: "Natali Craig", email: "natali.craig@worksphere.com", department: "Finance", role: "Financial Analyst", manager: "David Kim", joined: "2023-06-14", status: "Active", skills: "Forecasting, Excel", color: "avatar-purple" },
    { id: 107, name: "Drew Cano", email: "drew.cano@worksphere.com", department: "Product", role: "Product Manager", manager: "Sophia Chen", joined: "2020-10-05", status: "Active", skills: "Roadmaps, Agile", color: "avatar-green" },
    { id: 108, name: "Orlando Diggs", email: "orlando.diggs@worksphere.com", department: "Engineering", role: "QA Engineer", manager: "Marcus Lee", joined: "2024-05-20", status: "Active", skills: "Testing, Selenium", color: "avatar-orange" }
  ],
  projects: [
    { id: "PR-101", name: "Website Redesign", client: "Acme Corporation", manager: "Olivia Rhye", department: "Design", progress: 78, status: "In progress", priority: "High", due: "2026-11-14", team: 8 },
    { id: "PR-102", name: "Mobile App v2.0", client: "Northstar Labs", manager: "Demi Wilkinson", department: "Engineering", progress: 52, status: "In progress", priority: "High", due: "2026-12-05", team: 12 },
    { id: "PR-103", name: "Q4 Brand Campaign", client: "Internal", manager: "Lana Steiner", department: "Marketing", progress: 100, status: "Completed", priority: "Medium", due: "2026-10-02", team: 5 },
    { id: "PR-104", name: "Data Platform", client: "Vertex Systems", manager: "Phoenix Baker", department: "Engineering", progress: 34, status: "At risk", priority: "High", due: "2026-10-28", team: 9 },
    { id: "PR-105", name: "Employee Portal", client: "Internal", manager: "Drew Cano", department: "Product", progress: 21, status: "Planning", priority: "Low", due: "2027-01-12", team: 6 }
  ],
  tasks: [
    { id: "TSK-01", title: "Finalize homepage wireframes", project: "Website Redesign", assignee: "Olivia Rhye", priority: "High", status: "In progress", due: "2026-10-15", label: "Design" },
    { id: "TSK-02", title: "Set up authentication API", project: "Mobile App v2.0", assignee: "Demi Wilkinson", priority: "High", status: "To do", due: "2026-10-17", label: "Backend" },
    { id: "TSK-03", title: "Review campaign assets", project: "Q4 Brand Campaign", assignee: "Lana Steiner", priority: "Medium", status: "Done", due: "2026-10-10", label: "Marketing" },
    { id: "TSK-04", title: "Fix dashboard chart spacing", project: "Data Platform", assignee: "Phoenix Baker", priority: "Low", status: "In progress", due: "2026-10-19", label: "Frontend" },
    { id: "TSK-05", title: "Prepare sprint retrospective", project: "Employee Portal", assignee: "Drew Cano", priority: "Medium", status: "To do", due: "2026-10-21", label: "Planning" },
    { id: "TSK-06", title: "Run cross-browser tests", project: "Website Redesign", assignee: "Orlando Diggs", priority: "High", status: "In review", due: "2026-10-13", label: "QA" },
    { id: "TSK-07", title: "Update onboarding copy", project: "Employee Portal", assignee: "Candice Wu", priority: "Low", status: "Done", due: "2026-10-11", label: "Content" },
    { id: "TSK-08", title: "Audit API response times", project: "Data Platform", assignee: "Demi Wilkinson", priority: "Medium", status: "In progress", due: "2026-10-22", label: "Backend" }
  ],
  leaves: [
    { id: "LV-201", name: "Candice Wu", type: "Annual leave", from: "2026-10-15", to: "2026-10-18", days: 3, status: "Pending", reason: "Family travel" },
    { id: "LV-202", name: "Phoenix Baker", type: "Sick leave", from: "2026-10-12", to: "2026-10-12", days: 1, status: "Pending", reason: "Not feeling well" },
    { id: "LV-203", name: "Olivia Rhye", type: "Personal leave", from: "2026-10-21", to: "2026-10-21", days: 1, status: "Pending", reason: "Personal appointment" },
    { id: "LV-204", name: "Demi Wilkinson", type: "Annual leave", from: "2026-09-22", to: "2026-09-24", days: 3, status: "Approved", reason: "Planned break" }
  ],
  candidates: [
    { id: "CA-301", name: "Jordan Lee", role: "Frontend Developer", stage: "Technical", experience: "3 years", date: "2026-10-09" },
    { id: "CA-302", name: "Taylor Morgan", role: "Product Designer", stage: "Screening", experience: "5 years", date: "2026-10-08" },
    { id: "CA-303", name: "Alex Rivera", role: "Data Analyst", stage: "Applied", experience: "2 years", date: "2026-10-07" },
    { id: "CA-304", name: "Sam Patel", role: "Backend Developer", stage: "Selected", experience: "4 years", date: "2026-10-04" },
    { id: "CA-305", name: "Jamie Chen", role: "QA Engineer", stage: "HR", experience: "3 years", date: "2026-10-03" }
  ],
  notifications: [
    { title: "Leave request needs your review", detail: "Candice Wu submitted an annual leave request for Oct 15–18.", time: "10 minutes ago", kind: "calendar", unread: true },
    { title: "Project milestone completed", detail: "Q4 Brand Campaign has reached 100% completion.", time: "42 minutes ago", kind: "check-circle", unread: true },
    { title: "New candidate added", detail: "Jordan Lee applied for Frontend Developer.", time: "2 hours ago", kind: "user-plus", unread: true },
    { title: "Sprint review tomorrow", detail: "Mobile App v2.0 sprint review is scheduled for 11:00 AM.", time: "Yesterday", kind: "clock", unread: false }
  ],
  documents: [
    { name: "Employee Handbook 2026.pdf", category: "HR policy", size: "2.4 MB", date: "Oct 02, 2026" },
    { name: "Q4 Product Roadmap.pdf", category: "Project", size: "1.8 MB", date: "Sep 28, 2026" },
    { name: "Brand Guidelines.pdf", category: "Marketing", size: "4.1 MB", date: "Sep 20, 2026" },
    { name: "Remote Work Policy.pdf", category: "HR policy", size: "920 KB", date: "Sep 15, 2026" }
  ]
};

let data = loadData();
let currentPage = "overview";
let chartInstances = {};
let modalType = "";
let searchTimer;

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(seed));
  } catch (error) {
    return JSON.parse(JSON.stringify(seed));
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Could not save dashboard data:", error);
  }
}

function initials(name = "") {
  return name.split(" ").filter(Boolean).map(part => part[0]).slice(0, 2).join("").toUpperCase();
}

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function fmtDate(date) {
  if (!date) return "—";
  return new Date(date + "T12:00:00").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });
}

function icon(name) {
  return `<i data-lucide="${name}"></i>`;
}

function statusClass(status) {
  return String(status).toLowerCase().replace(/\s+/g, "-");
}

function statusPill(status) {
  return `<span class="status status-${statusClass(status)}">${esc(status)}</span>`;
}

function avatar(name, color = "avatar-purple") {
  return `<span class="avatar ${color}">${esc(initials(name))}</span>`;
}

function personCell(name, subtitle = "", color = "avatar-purple") {
  return `<div class="person-cell">${avatar(name, color)}<div><strong>${esc(name)}</strong><small>${esc(subtitle)}</small></div></div>`;
}

function heading(title, subtitle, actions = "") {
  return `<div class="page-heading"><div><p class="eyebrow">WORKSPHERE / ${esc(title.toUpperCase())}</p><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div><div class="heading-actions">${actions}</div></div>`;
}

function btn(label, action, primary = false, ico = "plus") {
  return `<button class="btn ${primary ? "btn-primary" : "btn-quiet"}" data-action="${action}">${icon(ico)}${label}</button>`;
}

function statCard(label, value, change, ico, tone, trend = "up", foot = "vs. last month") {
  return `<article class="stat-card"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon ${tone}">${icon(ico)}</span></div><div class="stat-value">${value}</div><div class="stat-bottom"><span class="trend ${trend === "down" ? "down" : ""}">${icon(trend === "down" ? "trending-down" : "trending-up")} ${change}</span><span>${foot}</span></div></article>`;
}

function panelHeader(title, subtitle = "", right = "") {
  return `<div class="panel-header"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div>${right}</div>`;
}

function emptyState(title, subtitle) {
  return `<div class="empty-state">${icon("inbox")}<strong>${title}</strong><p>${subtitle}</p></div>`;
}

function tableWrap(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows || ""}</tbody></table></div>`;
}

function departmentStats() {
  const departments = ["Engineering", "Design", "Marketing", "Product", "Human Resources", "Finance"];
  const numbers = [9, 5, 4, 3, 2, 1];
  const colors = ["var(--primary)", "var(--blue)", "var(--green)", "var(--orange)", "#cf79a1", "#8391a7"];

  return departments.map((name, index) => ({
    name,
    count: numbers[index],
    pct: Math.round(numbers[index] / 24 * 100),
    color: colors[index]
  }));
}

/* Navigation and page rendering */

function render() {
  const pageNames = {
    overview: "Overview",
    employees: "Employees",
    projects: "Projects",
    tasks: "Task board",
    resources: "Resources",
    attendance: "Attendance",
    leave: "Leave requests",
    performance: "Performance",
    recruitment: "Recruitment",
    analytics: "Analytics",
    documents: "Documents",
    notifications: "Notifications"
  };

  $$(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.page === currentPage);
  });

  const breadcrumb = $("#breadcrumbTitle");
  const employeeCount = $("#employeeNavCount");
  const leaveCount = $("#leaveNavCount");
  const content = $("#pageContent");

  if (!content) {
    console.error("Cannot find #pageContent in index.html.");
    return;
  }

  if (breadcrumb) breadcrumb.textContent = pageNames[currentPage] || "Overview";
  if (employeeCount) employeeCount.textContent = data.employees.length;
  if (leaveCount) leaveCount.textContent = data.leaves.filter(item => item.status === "Pending").length;

  const pages = {
    overview: renderOverview,
    employees: renderEmployees,
    projects: renderProjects,
    tasks: renderTasks,
    resources: renderResources,
    attendance: renderAttendance,
    leave: renderLeave,
    performance: renderPerformance,
    recruitment: renderRecruitment,
    analytics: renderAnalytics,
    documents: renderDocuments,
    notifications: renderNotifications
  };

  content.innerHTML = (pages[currentPage] || renderOverview)();

  if (window.lucide) window.lucide.createIcons();
  initCharts();
}

function navigate(page) {
  currentPage = page;
  render();

  if (window.innerWidth < 900 && $("#sidebar")) {
    $("#sidebar").classList.remove("open");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderOverview() {
  const active = data.employees.filter(employee => employee.status === "Active").length;
  const pending = data.leaves.filter(leave => leave.status === "Pending").length;

  const actions = `
    <select class="select-control" id="overviewRange">
      <option>Last 30 days</option>
      <option>Last 7 days</option>
      <option>This quarter</option>
    </select>
    ${btn("Export report", "export", false, "download")}
    ${btn("Add employee", "add-employee", true, "user-plus")}
  `;

  const departments = departmentStats().map(department => `
    <div class="dept-row">
      <span class="dept-icon">${icon("building-2")}</span>
      <div class="dept-meta">
        <div class="dept-title">${department.name}<span class="dept-sub"> · ${department.pct}%</span></div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${department.pct}%;background:${department.color}"></div>
        </div>
      </div>
      <div class="dept-count">${department.count}<small>people</small></div>
    </div>
  `).join("");

  const recent = data.employees.slice(0, 5).map(employee => `
    <tr>
      <td>${personCell(employee.name, employee.role, employee.color)}</td>
      <td>${esc(employee.department)}</td>
      <td>${fmtDate(employee.joined)}</td>
      <td>${statusPill(employee.status)}</td>
      <td><button class="table-action" data-action="view-employee" data-id="${employee.id}">${icon("arrow-up-right")}</button></td>
    </tr>
  `).join("");

  return `
    ${heading("Good Morning, Rushiraj 👋", "Here’s what’s happening across your organization today.", actions)}

    <div class="stats-grid">
      ${statCard("Total workforce", data.employees.length + 16, "8.2%", "users", "tone-purple")}
      ${statCard("Active employees", active + 14, "4.6%", "user-check", "tone-green")}
      ${statCard("Active projects", data.projects.filter(project => project.status !== "Completed").length + 7, "12.5%", "briefcase-business", "tone-blue")}
      ${statCard("Pending approvals", pending, "2 need attention", "clipboard-check", "tone-orange", "down", "awaiting your review")}
    </div>

    <div class="dashboard-grid">
      <section class="panel">
        ${panelHeader("Workforce overview", "Employee headcount and attendance trends",
          `<select class="select-control" id="chartRange"><option>Last 7 months</option><option>Last 6 months</option><option>This year</option></select>`)}
        <div class="chart-wrap"><canvas id="workforceChart"></canvas></div>
        <div class="chart-legend"><span class="legend-item"><i class="legend-dot"></i> Headcount</span><span class="legend-item"><i class="legend-dot alt"></i> Attendance</span></div>
      </section>

      <section class="panel">
        ${panelHeader("Department distribution", "Team size across departments")}
        <div class="department-list">${departments}</div>
      </section>
    </div>

    <div class="bottom-grid">
      <section class="panel table-panel">
        ${panelHeader("Recently added employees", "Your newest team members",
          `<button class="btn btn-quiet" data-page="employees">View all ${icon("arrow-right")}</button>`)}
        ${tableWrap(["EMPLOYEE", "DEPARTMENT", "JOINED DATE", "STATUS", ""], recent)}
        <div class="table-footer">
          <span>Showing ${Math.min(5, data.employees.length)} of ${data.employees.length} employees</span>
          <button class="btn btn-quiet" data-page="employees">Manage employees ${icon("arrow-right")}</button>
        </div>
      </section>

      <section class="panel">
        ${panelHeader("Recent activity", "Latest updates from your workspace")}
        <div class="activity-list">
          <div class="activity-item"><span class="activity-icon tone-green">${icon("check-circle")}</span><div class="activity-copy"><p><strong>Q4 Brand Campaign</strong> has been marked as completed.</p><small>42 minutes ago · Projects</small></div></div>
          <div class="activity-item"><span class="activity-icon tone-orange">${icon("calendar-clock")}</span><div class="activity-copy"><p><strong>${pending} leave requests</strong> are waiting for approval.</p><small>1 hour ago · People operations</small></div></div>
          <div class="activity-item"><span class="activity-icon tone-blue">${icon("user-plus")}</span><div class="activity-copy"><p><strong>Jordan Lee</strong> moved to the technical interview stage.</p><small>2 hours ago · Recruitment</small></div></div>
          <div class="activity-item"><span class="activity-icon tone-purple">${icon("target")}</span><div class="activity-copy"><p>Monthly team utilization is now at <strong>84%</strong>.</p><small>Yesterday · Resources</small></div></div>
        </div>
      </section>
    </div>
  `;
}

/* Employees */

function renderEmployees() {
  return `
    ${heading("Employees", "Manage employee profiles, teams, skills and employment details.", btn("Add employee", "add-employee", true, "user-plus"))}
    <div class="stats-grid">
      ${statCard("Total employees", data.employees.length, "8.2%", "users", "tone-purple")}
      ${statCard("Active", data.employees.filter(e => e.status === "Active").length, "4.6%", "user-check", "tone-green")}
      ${statCard("Departments", new Set(data.employees.map(e => e.department)).size, "Across teams", "building-2", "tone-blue")}
      ${statCard("On leave", data.employees.filter(e => e.status === "On leave").length, "Today", "calendar-days", "tone-orange")}
    </div>

    <div class="section-toolbar">
      <label class="global-search">${icon("search")}<input id="employeeSearch" type="search" placeholder="Search employees by name, role..." /></label>
      <select class="filter-input" id="departmentFilter">
        <option value="">All departments</option>
        ${[...new Set(data.employees.map(e => e.department))].map(department => `<option>${esc(department)}</option>`).join("")}
      </select>
      <select class="filter-input" id="employeeStatusFilter"><option value="">All statuses</option><option>Active</option><option>On leave</option></select>
      <span class="spacer"></span>
      <button class="btn btn-quiet" data-action="export">${icon("download")} Export</button>
    </div>

    <div id="employeeResults" class="employee-grid">${employeeCards(data.employees)}</div>
  `;
}

function employeeCards(list) {
  if (!list.length) return emptyState("No employees found", "Try changing your search or filters.");

  return list.map(employee => `
    <article class="employee-card">
      <div class="employee-card-top">
        ${avatar(employee.name, employee.color)}
        <button class="table-action" data-action="view-employee" data-id="${employee.id}">${icon("arrow-up-right")}</button>
      </div>
      <h3>${esc(employee.name)}</h3>
      <div class="job">${esc(employee.role)}</div>
      <div class="card-meta">
        <span>${icon("building-2")} ${esc(employee.department)}</span>
        <span>${icon("mail")} ${esc(employee.email)}</span>
        <span>${icon("calendar")} Joined ${fmtDate(employee.joined)}</span>
      </div>
      <div class="employee-card-footer">${statusPill(employee.status)}<small>${esc(employee.skills)}</small></div>
    </article>
  `).join("");
}

/* Projects */

function renderProjects() {
  const rows = data.projects.map(project => `
    <tr>
      <td><strong style="color:var(--text)">${esc(project.name)}</strong><div class="subtle" style="font-size:9px;margin-top:4px">${esc(project.id)} · ${esc(project.client)}</div></td>
      <td>${personCell(project.manager, project.department)}</td>
      <td><div style="min-width:100px"><div style="display:flex;justify-content:space-between;font-size:9px;margin-bottom:6px"><span>${project.progress}%</span><span class="subtle">complete</span></div><div class="progress-track"><div class="progress-fill" style="width:${project.progress}%"></div></div></div></td>
      <td>${statusPill(project.status)}</td><td>${statusPill(project.priority)}</td><td>${fmtDate(project.due)}</td>
      <td><button class="table-action" data-action="view-project" data-id="${project.id}">${icon("arrow-up-right")}</button></td>
    </tr>
  `).join("");

  return `
    ${heading("Projects", "Track project delivery, progress, priorities and team ownership.", btn("New project", "add-project", true, "plus"))}
    <div class="stats-grid">
      ${statCard("Total projects", data.projects.length, "3 new", "briefcase-business", "tone-purple")}
      ${statCard("In progress", data.projects.filter(p => p.status === "In progress").length, "On track", "activity", "tone-blue")}
      ${statCard("Completed", data.projects.filter(p => p.status === "Completed").length, "This quarter", "check-circle", "tone-green")}
      ${statCard("At risk", data.projects.filter(p => p.status === "At risk").length, "Needs attention", "alert-triangle", "tone-orange", "down", "priority projects")}
    </div>

    <div class="section-toolbar">
      <label class="global-search">${icon("search")}<input id="projectSearch" placeholder="Search projects..." /></label>
      <select class="filter-input" id="projectStatusFilter">
        <option value="">All statuses</option><option>In progress</option><option>Completed</option><option>At risk</option><option>Planning</option>
      </select>
      <span class="spacer"></span>${btn("Export", "export", false, "download")}
    </div>

    <section class="panel table-panel">
      ${panelHeader("All projects", `${data.projects.length} projects in your workspace`)}
      <div id="projectTable">${tableWrap(["PROJECT / CLIENT", "PROJECT LEAD", "PROGRESS", "STATUS", "PRIORITY", "DUE DATE", ""], rows)}</div>
      <div class="table-footer"><span>Project portfolio · Demo data</span><span>Updated just now</span></div>
    </section>
  `;
}

/* Tasks */

function renderTasks() {
  const columns = [["To do", "circle"], ["In progress", "clock"], ["In review", "eye"], ["Done", "check-circle"]];

  return `
    ${heading("Task board", "Plan work, prioritize tasks and keep every project moving.", btn("Create task", "add-task", true, "plus"))}
    <div class="section-toolbar">
      <label class="global-search">${icon("search")}<input id="taskSearch" placeholder="Search tasks..." /></label>
      <select class="filter-input" id="taskPriorityFilter"><option value="">All priorities</option><option>High</option><option>Medium</option><option>Low</option></select>
      <span class="spacer"></span><span class="subtle" style="font-size:10px">Drag a task card to change its status</span>
    </div>

    <div class="kanban-board" id="kanbanBoard">
      ${columns.map(([name, ico]) => `
        <div class="kanban-column" data-column="${name}">
          <div class="kanban-heading"><span>${icon(ico)} ${name}</span><b>${data.tasks.filter(task => task.status === name).length}</b></div>
          ${data.tasks.filter(task => task.status === name).map(taskCard).join("")}
        </div>
      `).join("")}
    </div>
  `;
}

function taskCard(task) {
  return `
    <article class="kanban-task" draggable="true" data-task-id="${task.id}">
      <div class="task-tags"><span class="tag ${task.priority === "High" ? "orange" : task.priority === "Low" ? "green" : ""}">${esc(task.priority)} priority</span><span class="tag">${esc(task.label)}</span></div>
      <h4>${esc(task.title)}</h4><p>${esc(task.project)}</p>
      <div class="kanban-task-footer"><span>${icon("calendar")} ${fmtDate(task.due)}</span>${avatar(task.assignee)}</div>
    </article>
  `;
}

/* Resources and attendance */

function renderResources() {
  const departments = departmentStats();

  return `
    ${heading("Resource management", "Balance team capacity, availability and project allocation.", btn("Plan allocation", "allocate-resource", true, "git-branch"))}
    <div class="stats-grid">
      ${statCard("Utilization rate", "84%", "6.4%", "gauge", "tone-purple")}
      ${statCard("Available capacity", "16%", "4 people", "users", "tone-green")}
      ${statCard("Allocated employees", "18", "2 new", "user-check", "tone-blue")}
      ${statCard("Overallocated", "2", "Review required", "alert-triangle", "tone-orange", "down", "employees")}
    </div>

    <div class="dashboard-grid">
      <section class="panel">
        ${panelHeader("Capacity by department", "Allocated capacity against available hours")}
        <div class="resource-bars">
          ${departments.map(department => `
            <div class="resource-row"><span>${department.name}</span><div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, department.pct * 1.9)}%;background:${department.color}"></div></div><strong>${Math.min(98, department.pct * 1.9)}%</strong></div>
          `).join("")}
        </div>
      </section>

      <section class="panel">
        ${panelHeader("Allocation health", "Current resource distribution")}
        <div class="metric-list">
          <div class="metric-line"><span>Fully allocated (80–100%)</span><strong>14 people</strong></div>
          <div class="metric-line"><span>Partially allocated (1–79%)</span><strong>8 people</strong></div>
          <div class="metric-line"><span>Available / bench</span><strong>4 people</strong></div>
          <div class="metric-line"><span>Resource conflicts</span><strong style="color:var(--red)">2 to review</strong></div>
          <div class="metric-line"><span>Average allocation</span><strong>84%</strong></div>
        </div>
      </section>
    </div>

    <section class="panel">
      ${panelHeader("Project-resource mapping", "Current team allocation by project")}
      <div class="table-wrap"><table><thead><tr><th>PROJECT</th><th>TEAM SIZE</th><th>ALLOCATION</th><th>CAPACITY</th><th>STATUS</th></tr></thead>
      <tbody>${data.projects.map(project => `<tr><td><strong style="color:var(--text)">${esc(project.name)}</strong></td><td>${project.team} people</td><td>${Math.min(98, project.progress + 20)}%</td><td><div class="progress-track" style="width:100px"><div class="progress-fill" style="width:${Math.min(98, project.progress + 20)}%"></div></div></td><td>${statusPill(project.status)}</td></tr>`).join("")}</tbody></table></div>
    </section>
  `;
}

function renderAttendance() {
  const people = data.employees.slice(0, 6);

  return `
    ${heading("Attendance", "Daily attendance, punctuality and workforce presence.", `<input type="date" class="filter-input" value="2026-10-11" id="attendanceDate"/> ${btn("Export attendance", "export", false, "download")}`)}
    <div class="stats-grid">
      ${statCard("Present today", "92%", "+2.4%", "user-check", "tone-green")}
      ${statCard("Late arrivals", "4", "2 fewer", "clock", "tone-orange")}
      ${statCard("Absent", "3", "1.2%", "user-x", "tone-purple")}
      ${statCard("Working remotely", "8", "Across teams", "laptop", "tone-blue")}
    </div>

    <div class="dashboard-grid">
      <section class="panel">${panelHeader("Attendance trend", "Daily attendance percentage")}<div class="chart-wrap"><canvas id="attendanceChart"></canvas></div></section>
      <section class="panel">
        ${panelHeader("Today's summary", "Sunday, October 11, 2026")}
        <div class="metric-list">
          <div class="metric-line"><span>Present in office</span><strong>156</strong></div>
          <div class="metric-line"><span>Working remotely</span><strong>38</strong></div>
          <div class="metric-line"><span>On approved leave</span><strong>${data.employees.filter(e => e.status === "On leave").length + 5}</strong></div>
          <div class="metric-line"><span>Late check-ins</span><strong>4</strong></div>
          <div class="metric-line"><span>Attendance rate</span><strong style="color:var(--green)">92%</strong></div>
        </div>
      </section>
    </div>

    <section class="panel table-panel">
      ${panelHeader("Team attendance", "Sample daily records")}
      <div class="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>CHECK IN</th><th>CHECK OUT</th><th>WORK MODE</th><th>STATUS</th></tr></thead>
      <tbody>${people.map((employee, i) => `<tr><td>${personCell(employee.name, employee.role, employee.color)}</td><td>${employee.department}</td><td>${["09:02 AM", "08:54 AM", "09:18 AM", "08:59 AM", "—", "09:05 AM"][i]}</td><td>${["05:42 PM", "05:36 PM", "05:51 PM", "05:40 PM", "—", "05:32 PM"][i]}</td><td>${statusPill(i === 1 || i === 5 ? "Remote" : "Present")}</td><td>${statusPill(i === 2 ? "Late" : i === 4 ? "On leave" : "Present")}</td></tr>`).join("")}</tbody></table></div>
    </section>
  `;
}

/* Leave requests */

function renderLeave() {
  const rows = data.leaves.map(leave => `
    <tr>
      <td>${personCell(leave.name, leave.type)}</td><td>${esc(leave.type)}</td>
      <td>${fmtDate(leave.from)}${leave.from !== leave.to ? " – " + fmtDate(leave.to) : ""}</td>
      <td>${leave.days} day${leave.days > 1 ? "s" : ""}</td><td>${statusPill(leave.status)}</td>
      <td>${leave.status === "Pending" ? `<button class="btn btn-quiet" data-action="approve-leave" data-id="${leave.id}">${icon("check")} Approve</button> <button class="table-action" title="Reject" data-action="reject-leave" data-id="${leave.id}">${icon("x")}</button>` : "—"}</td>
    </tr>
  `).join("");

  return `
    ${heading("Leave requests", "Review employee leave, update request status and monitor balances.", btn("Apply for leave", "apply-leave", true, "plus"))}
    <div class="stats-grid">
      ${statCard("Pending requests", data.leaves.filter(l => l.status === "Pending").length, "Needs review", "calendar-clock", "tone-orange")}
      ${statCard("Approved this month", data.leaves.filter(l => l.status === "Approved").length + 18, "On schedule", "check-circle", "tone-green")}
      ${statCard("Days requested", data.leaves.reduce((sum, leave) => sum + leave.days, 0), "Across requests", "calendar-days", "tone-blue")}
      ${statCard("Team availability", "94%", "Healthy coverage", "users", "tone-purple")}
    </div>

    <section class="panel table-panel">
      ${panelHeader("All leave requests", "Approve or reject pending requests")}
      <div class="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>LEAVE TYPE</th><th>DATES</th><th>DURATION</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="table-footer"><span>${data.leaves.length} requests · Demo workflow</span><span>Changes save in this browser</span></div>
    </section>
  `;
}

/* Performance */

function renderPerformance() {
  return `
    ${heading("Performance", "Monitor goals, reviews and development across teams.", btn("New review cycle", "new-review", true, "plus"))}
    <div class="stats-grid">
      ${statCard("Avg. performance", "4.2/5", "+0.3", "target", "tone-purple")}
      ${statCard("Goals achieved", "78%", "+6.2%", "check-circle", "tone-green")}
      ${statCard("Reviews completed", "86%", "Q3 cycle", "clipboard-check", "tone-blue")}
      ${statCard("Development plans", "12", "Need follow-up", "graduation-cap", "tone-orange")}
    </div>

    <div class="dashboard-grid">
      <section class="panel">${panelHeader("Performance trend", "Average review score across quarters")}<div class="chart-wrap"><canvas id="performanceChart"></canvas></div></section>
      <section class="panel">
        ${panelHeader("Department KPI achievement", "Progress against team goals")}
        <div class="resource-bars">
          ${[["Engineering", 88], ["Design", 91], ["Marketing", 76], ["Product", 83], ["Human Resources", 79]].map(([name, value]) => `<div class="resource-row"><span>${name}</span><div class="progress-track"><div class="progress-fill" style="width:${value}%;background:${value > 85 ? "var(--green)" : "var(--primary)"}"></div></div><strong>${value}%</strong></div>`).join("")}
        </div>
      </section>
    </div>

    <section class="panel">
      ${panelHeader("Upcoming review checkpoints", "Suggested review follow-ups")}
      <div class="metric-list">
        <div class="metric-line"><span>Self-assessments due</span><strong>Oct 16, 2026 · 8 employees</strong></div>
        <div class="metric-line"><span>Manager feedback due</span><strong>Oct 22, 2026 · 5 employees</strong></div>
        <div class="metric-line"><span>Development plan check-in</span><strong>Oct 30, 2026 · 12 employees</strong></div>
      </div>
    </section>
  `;
}

/* Recruitment */

function renderRecruitment() {
  const stages = ["Applied", "Screening", "Assessment", "Technical", "HR", "Selected", "Offer", "Joined"];
  const counts = [8, 5, 3, 4, 2, 2, 1, 1];

  return `
    ${heading("Recruitment", "Manage candidates, interviews and the hiring pipeline.", btn("Add candidate", "add-candidate", true, "user-plus"))}
    <div class="stats-grid">
      ${statCard("Open positions", "8", "+2 this month", "briefcase-business", "tone-purple")}
      ${statCard("Applications", "126", "+18.4%", "users", "tone-blue")}
      ${statCard("Interviews this week", "14", "4 today", "calendar-check", "tone-orange")}
      ${statCard("Hires this month", "6", "+2 vs. target", "user-check", "tone-green")}
    </div>

    <section class="panel" style="margin-bottom:18px">
      ${panelHeader("Hiring pipeline", "Candidate distribution across recruitment stages")}
      <div class="pipeline">${stages.map((stage, index) => `<div class="pipeline-step ${index === 3 ? "active" : ""}"><strong>${counts[index]}</strong><span>${stage}</span></div>`).join("")}</div>
    </section>

    <section class="panel table-panel">
      ${panelHeader("Recent candidates", "Latest candidate applications", `<label class="global-search">${icon("search")}<input id="candidateSearch" placeholder="Search candidates..." /></label>`)}
      <div id="candidateTable">${candidateRows(data.candidates)}</div>
    </section>
  `;
}

function candidateRows(list) {
  if (!list.length) return emptyState("No candidates found", "Try a different search.");

  return `<div class="table-wrap"><table><thead><tr><th>CANDIDATE</th><th>POSITION</th><th>EXPERIENCE</th><th>STAGE</th><th>APPLIED</th><th>ACTION</th></tr></thead><tbody>
    ${list.map(candidate => `<tr><td>${personCell(candidate.name, candidate.id)}</td><td>${esc(candidate.role)}</td><td>${esc(candidate.experience)}</td><td><select class="filter-input candidate-stage" data-id="${candidate.id}">${["Applied", "Screening", "Assessment", "Technical", "HR", "Selected", "Offer", "Joined"].map(stage => `<option ${stage === candidate.stage ? "selected" : ""}>${stage}</option>`).join("")}</select></td><td>${fmtDate(candidate.date)}</td><td><button class="table-action" data-action="candidate-detail" data-id="${candidate.id}">${icon("arrow-up-right")}</button></td></tr>`).join("")}
    </tbody></table></div>`;
}

/* Analytics */

function renderAnalytics() {
  return `
    ${heading("Business intelligence", "A consolidated view of workforce, project and HR performance.", btn("Export analytics", "export", true, "download"))}
    <div class="stats-grid">
      ${statCard("Headcount growth", "+8.2%", "Year to date", "users", "tone-purple")}
      ${statCard("Project delivery", "91%", "+3.5%", "check-circle", "tone-green")}
      ${statCard("Resource utilization", "84%", "Target 80%", "gauge", "tone-blue")}
      ${statCard("Employee satisfaction", "92%", "+1.8%", "heart-handshake", "tone-orange")}
    </div>

    <div class="dashboard-grid">
      <section class="panel">${panelHeader("Headcount trend", "Monthly workforce movement")}<div class="chart-wrap"><canvas id="workforceChart"></canvas></div></section>
      <section class="panel">${panelHeader("Project completion", "Portfolio delivery status")}<div class="chart-wrap short"><canvas id="projectChart"></canvas></div><div class="chart-legend"><span class="legend-item"><i class="legend-dot green"></i> Completed</span><span class="legend-item"><i class="legend-dot"></i> In progress</span><span class="legend-item"><i class="legend-dot alt"></i> Planning / at risk</span></div></section>
    </div>

    <div class="two-column">
      <section class="panel">${panelHeader("Workforce analytics", "Key people indicators")}<div class="metric-list"><div class="metric-line"><span>Average tenure</span><strong>2.8 years</strong></div><div class="metric-line"><span>Average attendance</span><strong>92%</strong></div><div class="metric-line"><span>Internal mobility</span><strong>14%</strong></div><div class="metric-line"><span>Training completion</span><strong>87%</strong></div></div></section>
      <section class="panel">${panelHeader("Operational analytics", "Service and approval indicators")}<div class="metric-list"><div class="metric-line"><span>Approvals completed within SLA</span><strong>96%</strong></div><div class="metric-line"><span>Open requests</span><strong>27</strong></div><div class="metric-line"><span>Average resolution</span><strong>6.4 hrs</strong></div><div class="metric-line"><span>Delayed projects</span><strong>1</strong></div></div></section>
    </div>
  `;
}

/* Documents */

function renderDocuments() {
  return `
    ${heading("Documents", "Find and organize company, employee and project files.", btn("Upload document", "upload-document", true, "upload"))}
    <div class="stats-grid">
      ${statCard("Total documents", data.documents.length + 124, "12 added", "files", "tone-purple")}
      ${statCard("HR policies", "18", "Up to date", "shield-check", "tone-green")}
      ${statCard("Project files", "86", "Across projects", "folder-kanban", "tone-blue")}
      ${statCard("Needs review", "3", "Attention required", "file-warning", "tone-orange")}
    </div>

    <div class="section-toolbar">
      <label class="global-search">${icon("search")}<input id="documentSearch" placeholder="Search documents..." /></label>
      <select class="filter-input" id="documentCategory"><option value="">All categories</option>${[...new Set(data.documents.map(doc => doc.category))].map(category => `<option>${esc(category)}</option>`).join("")}</select>
      <span class="spacer"></span>${btn("Export list", "export", false, "download")}
    </div>

    <section class="panel" id="documentList">${documentRows(data.documents)}</section>
  `;
}

function documentRows(list) {
  if (!list.length) return emptyState("No documents found", "Try another search or category.");

  return list.map(doc => `
    <div class="document-row">
      <span class="file-icon">${icon("file-text")}</span>
      <div><strong>${esc(doc.name)}</strong><small>${esc(doc.category)} · ${esc(doc.size)} · Updated ${esc(doc.date)}</small></div>
      <span class="spacer"></span>
      <button data-action="download-document" data-name="${esc(doc.name)}" title="Download">${icon("download")}</button>
      <button data-action="document-info" data-name="${esc(doc.name)}" title="Details">${icon("ellipsis")}</button>
    </div>
  `).join("");
}

/* Notifications */

function renderNotifications() {
  return `
    ${heading("Notifications", "Stay up to date with approvals, tasks and project changes.", `<button class="btn btn-quiet" data-action="mark-read">${icon("check-check")} Mark all as read</button>`)}
    <div class="stats-grid">
      ${statCard("Total notifications", data.notifications.length, "This week", "bell", "tone-purple")}
      ${statCard("Unread", data.notifications.filter(n => n.unread).length, "Needs attention", "mail", "tone-orange")}
      ${statCard("Approvals", data.leaves.filter(l => l.status === "Pending").length, "Pending", "clipboard-check", "tone-blue")}
      ${statCard("System status", "Healthy", "All systems", "shield-check", "tone-green")}
    </div>

    <section class="panel">
      ${panelHeader("Recent activity", "Your latest workspace updates")}
      <div class="notification-list">
        ${data.notifications.map((notification, index) => `
          <div class="notification-row ${notification.unread ? "unread" : ""}">
            <span class="activity-icon ${index % 2 ? "tone-blue" : "tone-purple"}">${icon(notification.kind || "bell")}</span>
            <div style="flex:1"><p><strong>${esc(notification.title)}</strong><br>${esc(notification.detail)}</p><small>${esc(notification.time)}</small></div>
            ${notification.unread ? `<button class="btn btn-quiet" data-action="read-notification" data-id="${index}">Mark read</button>` : `<span class="subtle" style="font-size:9px">Read</span>`}
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

/* Charts */

function initCharts() {
  if (!window.Chart) return;

  Object.values(chartInstances).forEach(chart => chart.destroy());
  chartInstances = {};

  const dark = document.body.classList.contains("dark");
  const textColor = dark ? "#9aa6bb" : "#8490a3";
  const gridColor = dark ? "#2b3447" : "#edf0f5";

  Chart.defaults.font.family = "'DM Sans', sans-serif";
  Chart.defaults.color = textColor;

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: dark ? "#252d40" : "#1b2434",
        padding: 11,
        displayColors: false
      }
    },
    scales: {
      x: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 10 } } },
      y: { grid: { color: gridColor, drawTicks: false }, border: { display: false }, ticks: { font: { size: 10 }, padding: 9 } }
    }
  };

  const makeLine = (id, labels, datasets) => {
    const canvas = $("#" + id);
    if (!canvas) return;

    chartInstances[id] = new Chart(canvas, {
      type: "line",
      data: {
        labels,
        datasets: datasets.map((dataset, index) => ({
          label: dataset.label,
          data: dataset.data,
          borderColor: index ? "#b9b1ff" : "#6758e8",
          backgroundColor: index ? "#b9b1ff18" : "#6758e81a",
          fill: true,
          tension: 0.38,
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
          pointBackgroundColor: index ? "#b9b1ff" : "#6758e8"
        }))
      },
      options: lineOptions
    });
  };

  makeLine("workforceChart", ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"], [
    { label: "Headcount", data: [188, 192, 195, 201, 208, 216, 224] },
    { label: "Attendance", data: [174, 181, 178, 190, 195, 204, 211] }
  ]);

  makeLine("attendanceChart", ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], [
    { label: "Attendance", data: [95, 91, 94, 92, 96, 88, 92] }
  ]);

  makeLine("performanceChart", ["Q1", "Q2", "Q3", "Q4"], [
    { label: "Score", data: [3.7, 3.9, 4.1, 4.2] }
  ]);

  const projectCanvas = $("#projectChart");
  if (projectCanvas) {
    chartInstances.projectChart = new Chart(projectCanvas, {
      type: "doughnut",
      data: {
        labels: ["Completed", "In progress", "Planning / at risk"],
        datasets: [{
          data: [1, 2, 2],
          backgroundColor: ["#39b98a", "#6758e8", "#b9b1ff"],
          borderWidth: 0,
          hoverOffset: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: { legend: { display: false }, tooltip: { padding: 10 } }
      }
    });
  }
}

/* Modal forms */

function openModal(type) {
  modalType = type;

  const config = {
    "add-employee": {
      title: "Add employee",
      eyebrow: "EMPLOYEE DIRECTORY",
      submit: "Create employee",
      fields: [
        ["name", "Full name", "text", "e.g. Aanya Sharma", 1],
        ["email", "Work email", "email", "name@company.com", 1],
        ["role", "Job title", "text", "e.g. Product Designer", 1],
        ["department", "Department", "select", ["Engineering", "Design", "Marketing", "Product", "Human Resources", "Finance"], 1],
        ["manager", "Reporting manager", "text", "Manager name", 0],
        ["joined", "Joining date", "date", "", 0],
        ["status", "Employment status", "select", ["Active", "On leave"], 0],
        ["skills", "Skills", "text", "e.g. JavaScript, Figma", 0]
      ]
    },
    "add-project": {
      title: "Create project",
      eyebrow: "PROJECT MANAGEMENT",
      submit: "Create project",
      fields: [
        ["name", "Project name", "text", "e.g. Customer Portal", 1],
        ["client", "Client / team", "text", "Client name", 1],
        ["manager", "Project lead", "text", "Project manager", 1],
        ["department", "Department", "select", ["Engineering", "Design", "Marketing", "Product", "Human Resources", "Finance"], 1],
        ["due", "Target end date", "date", "", 1],
        ["priority", "Priority", "select", ["High", "Medium", "Low"], 1],
        ["status", "Project status", "select", ["Planning", "In progress", "At risk", "Completed"], 1]
      ]
    },
    "add-task": {
      title: "Create task",
      eyebrow: "TASK MANAGEMENT",
      submit: "Create task",
      fields: [
        ["title", "Task title", "text", "What needs to be done?", 1],
        ["project", "Project", "select", data.projects.map(p => p.name), 1],
        ["assignee", "Assignee", "select", data.employees.map(e => e.name), 1],
        ["priority", "Priority", "select", ["High", "Medium", "Low"], 1],
        ["status", "Status", "select", ["To do", "In progress", "In review", "Done"], 1],
        ["due", "Due date", "date", "", 1],
        ["label", "Label", "text", "e.g. Design, Backend", 0]
      ]
    },
    "apply-leave": {
      title: "Apply for leave",
      eyebrow: "LEAVE MANAGEMENT",
      submit: "Submit request",
      fields: [
        ["name", "Employee name", "select", data.employees.map(e => e.name), 1],
        ["type", "Leave type", "select", ["Annual leave", "Sick leave", "Personal leave", "Unpaid leave"], 1],
        ["from", "Start date", "date", "", 1],
        ["to", "End date", "date", "", 1],
        ["reason", "Reason", "textarea", "Add a short reason", 1]
      ]
    },
    "add-candidate": {
      title: "Add candidate",
      eyebrow: "RECRUITMENT",
      submit: "Add candidate",
      fields: [
        ["name", "Candidate name", "text", "Full name", 1],
        ["role", "Position", "text", "e.g. Frontend Developer", 1],
        ["experience", "Experience", "text", "e.g. 3 years", 1],
        ["stage", "Stage", "select", ["Applied", "Screening", "Assessment", "Technical", "HR", "Selected", "Offer", "Joined"], 1],
        ["date", "Application date", "date", "", 1]
      ]
    },
    "allocate-resource": {
      title: "Plan resource allocation",
      eyebrow: "RESOURCE MANAGEMENT",
      submit: "Save allocation",
      fields: [
        ["employee", "Employee", "select", data.employees.map(e => e.name), 1],
        ["project", "Project", "select", data.projects.map(p => p.name), 1],
        ["allocation", "Allocation percentage", "select", ["25%", "50%", "75%", "100%"], 1],
        ["start", "Start date", "date", "", 1],
        ["end", "End date", "date", "", 1]
      ]
    },
    "new-review": {
      title: "Create review cycle",
      eyebrow: "PERFORMANCE",
      submit: "Create review cycle",
      fields: [
        ["name", "Review cycle name", "text", "e.g. Q4 2026 Review", 1],
        ["start", "Start date", "date", "", 1],
        ["end", "End date", "date", "", 1],
        ["department", "Department", "select", ["All departments", "Engineering", "Design", "Marketing", "Product", "Human Resources", "Finance"], 1]
      ]
    },
    "upload-document": {
      title: "Add document record",
      eyebrow: "DOCUMENT MANAGEMENT",
      submit: "Add document",
      fields: [
        ["name", "Document name", "text", "e.g. Team policy.pdf", 1],
        ["category", "Category", "select", ["HR policy", "Project", "Marketing", "Employee", "Company"], 1],
        ["size", "File size", "text", "e.g. 1.2 MB", 1]
      ]
    }
  };

  const formConfig = config[type];
  if (!formConfig) {
    toast("This action is a demo placeholder.");
    return;
  }

  $("#modalTitle").textContent = formConfig.title;
  $("#modalEyebrow").textContent = formConfig.eyebrow;
  $("#saveModal").style.display = "";
  $("#saveModal").innerHTML = icon("plus") + formConfig.submit;

  $("#modalFields").innerHTML = formConfig.fields.map(([name, label, kind, extra, required]) => {
    let control = "";

    if (kind === "select") {
      control = `<select name="${name}" ${required ? "required" : ""}>${extra.map(option => `<option value="${esc(option)}">${esc(option)}</option>`).join("")}</select>`;
    } else if (kind === "textarea") {
      control = `<textarea name="${name}" placeholder="${esc(extra)}" ${required ? "required" : ""}></textarea>`;
    } else {
      control = `<input name="${name}" type="${kind}" placeholder="${esc(extra || "")}" ${required ? "required" : ""}/>`;
    }

    return `<div class="field ${kind === "textarea" || name === "skills" ? "full" : ""}"><label>${label}${required ? " *" : ""}</label>${control}</div>`;
  }).join("");

  $("#modalBackdrop").classList.add("open");
  if (window.lucide) window.lucide.createIcons();
  $("#modalFields input, #modalFields select")?.focus();
}

function closeModal() {
  $("#modalBackdrop")?.classList.remove("open");
}

function submitModal(event) {
  event.preventDefault();

  const values = Object.fromEntries(new FormData(event.target).entries());

  if (modalType === "add-employee") {
    data.employees.unshift({
      id: Date.now(),
      name: values.name,
      email: values.email,
      department: values.department,
      role: values.role,
      manager: values.manager || "Not assigned",
      joined: values.joined || new Date().toISOString().slice(0, 10),
      status: values.status || "Active",
      skills: values.skills || "Not specified",
      color: ["avatar-purple", "avatar-green", "avatar-orange", "avatar-blue", "avatar-pink"][data.employees.length % 5]
    });
    toast("Employee added successfully.");
  } else if (modalType === "add-project") {
    data.projects.unshift({
      id: "PR-" + Date.now().toString().slice(-4),
      name: values.name,
      client: values.client,
      manager: values.manager,
      department: values.department,
      progress: 0,
      status: values.status,
      priority: values.priority,
      due: values.due,
      team: 1
    });
    toast("Project created successfully.");
  } else if (modalType === "add-task") {
    data.tasks.unshift({ id: "TSK-" + Date.now().toString().slice(-4), ...values });
    toast("Task created successfully.");
  } else if (modalType === "apply-leave") {
    const from = new Date(values.from + "T12:00:00");
    const to = new Date(values.to + "T12:00:00");

    if (to < from) {
      toast("End date must be on or after the start date.");
      return;
    }

    data.leaves.unshift({
      id: "LV-" + Date.now().toString().slice(-4),
      name: values.name,
      type: values.type,
      from: values.from,
      to: values.to,
      days: Math.max(1, Math.round((to - from) / 86400000)),
      status: "Pending",
      reason: values.reason
    });
    toast("Leave request submitted.");
  } else if (modalType === "add-candidate") {
    data.candidates.unshift({ id: "CA-" + Date.now().toString().slice(-4), ...values });
    toast("Candidate added to pipeline.");
  } else if (modalType === "allocate-resource") {
    toast(`Allocation plan saved for ${values.employee}.`);
  } else if (modalType === "new-review") {
    toast("Review cycle created in this demo.");
  } else if (modalType === "upload-document") {
    data.documents.unshift({
      name: values.name,
      category: values.category,
      size: values.size,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
    });
    toast("Document record added. No file was uploaded.");
  }

  saveData();
  closeModal();
  render();
}

function toast(message) {
  const region = $("#toastRegion");
  if (!region) {
    alert(message);
    return;
  }

  const element = document.createElement("div");
  element.className = "toast";
  element.innerHTML = `${icon("check-circle")}<span>${esc(message)}</span>`;
  region.appendChild(element);

  if (window.lucide) window.lucide.createIcons();
  setTimeout(() => element.remove(), 3300);
}

/* CSV export */

function exportCSV() {
  let rows = [];
  let filename = "worksphere-export.csv";

  if (currentPage === "employees") {
    rows = [["ID", "Name", "Email", "Department", "Role", "Manager", "Joined", "Status", "Skills"],
      ...data.employees.map(e => [e.id, e.name, e.email, e.department, e.role, e.manager, e.joined, e.status, e.skills])];
    filename = "employees.csv";
  } else if (currentPage === "projects") {
    rows = [["ID", "Project", "Client", "Manager", "Department", "Progress", "Status", "Priority", "Due date"],
      ...data.projects.map(p => [p.id, p.name, p.client, p.manager, p.department, p.progress + "%", p.status, p.priority, p.due])];
    filename = "projects.csv";
  } else if (currentPage === "tasks") {
    rows = [["ID", "Task", "Project", "Assignee", "Priority", "Status", "Due date"],
      ...data.tasks.map(t => [t.id, t.title, t.project, t.assignee, t.priority, t.status, t.due])];
    filename = "tasks.csv";
  } else if (currentPage === "leave") {
    rows = [["ID", "Employee", "Type", "From", "To", "Days", "Status"],
      ...data.leaves.map(l => [l.id, l.name, l.type, l.from, l.to, l.days, l.status])];
    filename = "leave-requests.csv";
  } else {
    rows = [["Metric", "Value"], ["Employees", data.employees.length], ["Projects", data.projects.length], ["Tasks", data.tasks.length], ["Leave requests", data.leaves.length]];
  }

  const csv = rows.map(row => row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);

  toast("Export downloaded as CSV.");
}

/* Detail windows */

function viewEmployee(id) {
  const employee = data.employees.find(item => String(item.id) === String(id));
  if (!employee) return;

  $("#modalTitle").textContent = employee.name;
  $("#modalEyebrow").textContent = "EMPLOYEE 360° PROFILE";
  $("#saveModal").style.display = "none";

  $("#modalFields").innerHTML = `
    <div class="field full">${personCell(employee.name, employee.role, employee.color)}</div>
    <div class="field"><label>Email</label><input value="${esc(employee.email)}" readonly></div>
    <div class="field"><label>Department</label><input value="${esc(employee.department)}" readonly></div>
    <div class="field"><label>Reporting manager</label><input value="${esc(employee.manager)}" readonly></div>
    <div class="field"><label>Joined date</label><input value="${fmtDate(employee.joined)}" readonly></div>
    <div class="field"><label>Status</label><input value="${esc(employee.status)}" readonly></div>
    <div class="field full"><label>Skills</label><textarea readonly>${esc(employee.skills)}</textarea></div>
    <div class="field full"><label>Project activity</label><textarea readonly>${data.projects.filter(p => p.manager === employee.name).map(p => p.name).join(", ") || "No projects directly managed in sample data."}</textarea></div>
  `;

  $("#modalBackdrop").classList.add("open");
}

function viewProject(id) {
  const project = data.projects.find(item => item.id === id);
  if (!project) return;

  $("#modalTitle").textContent = project.name;
  $("#modalEyebrow").textContent = "PROJECT DETAILS";
  $("#saveModal").style.display = "none";

  $("#modalFields").innerHTML = `
    ${[
      ["Project ID", project.id],
      ["Client", project.client],
      ["Project lead", project.manager],
      ["Department", project.department],
      ["Status", project.status],
      ["Priority", project.priority],
      ["Due date", fmtDate(project.due)],
      ["Team size", project.team + " people"]
    ].map(([label, value]) => `<div class="field"><label>${label}</label><input readonly value="${esc(value)}"></div>`).join("")}
    <div class="field full"><label>Project completion</label><div class="progress-track" style="height:10px"><div class="progress-fill" style="width:${project.progress}%"></div></div><small class="subtle">${project.progress}% complete</small></div>
  `;

  $("#modalBackdrop").classList.add("open");
}

/* Actions and event listeners */

function readNotification(index) {
  if (data.notifications[index]) data.notifications[index].unread = false;
  saveData();
  render();
}

function handleAction(action, id, element) {
  const modalActions = [
    "add-employee", "add-project", "add-task", "apply-leave",
    "add-candidate", "allocate-resource", "new-review", "upload-document"
  ];

  if (modalActions.includes(action)) {
    openModal(action);
    return;
  }

  if (action === "export") {
    exportCSV();
    return;
  }

  if (action === "view-employee") {
    viewEmployee(id);
    return;
  }

  if (action === "view-project") {
    viewProject(id);
    return;
  }

  if (action === "approve-leave" || action === "reject-leave") {
    const leave = data.leaves.find(item => item.id === id);
    if (!leave) return;

    const status = action === "approve-leave" ? "Approved" : "Rejected";

    if (confirm(`${status} leave request for ${leave.name}?`)) {
      leave.status = status;
      saveData();
      render();
      toast(`Leave request ${status.toLowerCase()}.`);
    }
    return;
  }

  if (action === "read-notification") {
    readNotification(Number(id));
    toast("Notification marked as read.");
    return;
  }

  if (action === "mark-read") {
    data.notifications.forEach(notification => notification.unread = false);
    saveData();
    render();
    toast("All notifications marked as read.");
    return;
  }

  if (action === "candidate-detail") {
    const candidate = data.candidates.find(item => item.id === id);
    if (candidate) {
      alert(`${candidate.name}\n${candidate.role}\nExperience: ${candidate.experience}\nStage: ${candidate.stage}\nApplied: ${fmtDate(candidate.date)}`);
    }
    return;
  }

  if (action === "download-document") {
    toast("This demo stores document records only; no file is attached.");
    return;
  }

  if (action === "document-info") {
    const doc = data.documents.find(item => item.name === element.dataset.name);
    if (doc) alert(`${doc.name}\nCategory: ${doc.category}\nSize: ${doc.size}\nUpdated: ${doc.date}`);
    return;
  }

  if (action === "profile") {
    toast("Signed in as Ayush Thorat · Administrator");
    return;
  }

  if (action === "help") {
    alert("WorkSphere demo help\n\nUse the left navigation to explore modules. Add records using the purple buttons. Data is saved in this browser.");
  }
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");

  if (pageButton) {
    event.preventDefault();
    navigate(pageButton.dataset.page);
    return;
  }

  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    handleAction(actionButton.dataset.action, actionButton.dataset.id, actionButton);
  }
});

if ($("#mainNav")) {
  $("#mainNav").addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (button) navigate(button.dataset.page);
  });
}

if ($("#modalForm")) $("#modalForm").addEventListener("submit", submitModal);
if ($("#closeModal")) $("#closeModal").addEventListener("click", closeModal);
if ($("#cancelModal")) $("#cancelModal").addEventListener("click", closeModal);

if ($("#modalBackdrop")) {
  $("#modalBackdrop").addEventListener("click", event => {
    if (event.target === $("#modalBackdrop")) closeModal();
  });
}

if ($("#menuToggle")) {
  $("#menuToggle").addEventListener("click", () => {
    if ($("#sidebar")) $("#sidebar").classList.toggle("open");
  });
}

if ($("#themeToggle")) {
  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");

    try {
      localStorage.setItem("worksphere-dark", document.body.classList.contains("dark") ? "1" : "0");
    } catch (error) {
      console.warn("Could not save theme preference.");
    }

    $("#themeToggle").innerHTML = icon(document.body.classList.contains("dark") ? "sun" : "moon");
    if (window.lucide) window.lucide.createIcons();
    initCharts();
  });
}

try {
  if (localStorage.getItem("worksphere-dark") === "1") {
    document.body.classList.add("dark");
    if ($("#themeToggle")) $("#themeToggle").innerHTML = icon("sun");
  }
} catch (error) {
  console.warn("Theme preference unavailable.");
}

if ($("#profileMenu")) $("#profileMenu").addEventListener("click", () => handleAction("profile"));
if ($("#helpBtn")) $("#helpBtn").addEventListener("click", () => handleAction("help"));
if ($("#topNotifications")) $("#topNotifications").addEventListener("click", () => navigate("notifications"));

if ($("#globalSearch")) {
  $("#globalSearch").addEventListener("input", event => {
    clearTimeout(searchTimer);

    const query = event.target.value.trim().toLowerCase();
    if (!query) return;

    searchTimer = setTimeout(() => {
      const employee = data.employees.find(item => (item.name + " " + item.role + " " + item.department).toLowerCase().includes(query));
      const project = data.projects.find(item => (item.name + " " + item.client).toLowerCase().includes(query));
      const task = data.tasks.find(item => (item.title + " " + item.project).toLowerCase().includes(query));

      if (employee) {
        navigate("employees");
        if ($("#employeeSearch")) $("#employeeSearch").value = query;
        filterEmployees();
      } else if (project) {
        navigate("projects");
        if ($("#projectSearch")) $("#projectSearch").value = query;
        filterProjects();
      } else if (task) {
        navigate("tasks");
        if ($("#taskSearch")) $("#taskSearch").value = query;
        filterTasks();
      } else {
        toast("No matching employee, project or task found.");
      }
    }, 250);
  });
}

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#globalSearch")?.focus();
  }

  if (event.key === "Escape") closeModal();
});

/* Search and filters */

function filterEmployees() {
  const query = ($("#employeeSearch")?.value || "").toLowerCase();
  const department = $("#departmentFilter")?.value || "";
  const status = $("#employeeStatusFilter")?.value || "";

  const list = data.employees.filter(employee =>
    (employee.name + " " + employee.email + " " + employee.role + " " + employee.skills).toLowerCase().includes(query) &&
    (!department || employee.department === department) &&
    (!status || employee.status === status)
  );

  if ($("#employeeResults")) $("#employeeResults").innerHTML = employeeCards(list);
  if (window.lucide) window.lucide.createIcons();
}

function filterProjects() {
  const query = ($("#projectSearch")?.value || "").toLowerCase();
  const status = $("#projectStatusFilter")?.value || "";

  const list = data.projects.filter(project =>
    (project.name + " " + project.client + " " + project.manager).toLowerCase().includes(query) &&
    (!status || project.status === status)
  );

  const rows = list.map(project => `
    <tr>
      <td><strong style="color:var(--text)">${esc(project.name)}</strong><div class="subtle" style="font-size:9px;margin-top:4px">${esc(project.id)} · ${esc(project.client)}</div></td>
      <td>${personCell(project.manager, project.department)}</td>
      <td><div style="min-width:100px"><div style="font-size:9px;margin-bottom:6px">${project.progress}% complete</div><div class="progress-track"><div class="progress-fill" style="width:${project.progress}%"></div></div></div></td>
      <td>${statusPill(project.status)}</td><td>${statusPill(project.priority)}</td><td>${fmtDate(project.due)}</td>
      <td><button class="table-action" data-action="view-project" data-id="${project.id}">${icon("arrow-up-right")}</button></td>
    </tr>
  `).join("");

  if ($("#projectTable")) {
    $("#projectTable").innerHTML = list.length
      ? tableWrap(["PROJECT / CLIENT", "PROJECT LEAD", "PROGRESS", "STATUS", "PRIORITY", "DUE DATE", ""], rows)
      : emptyState("No projects found", "Try changing your search or status filter.");
  }

  if (window.lucide) window.lucide.createIcons();
}

function filterTasks() {
  const query = ($("#taskSearch")?.value || "").toLowerCase();
  const priority = $("#taskPriorityFilter")?.value || "";

  $$(".kanban-column").forEach(column => {
    let count = 0;

    $$(".kanban-task", column).forEach(card => {
      const task = data.tasks.find(item => item.id === card.dataset.taskId);
      const show = task &&
        (task.title + " " + task.project + " " + task.assignee).toLowerCase().includes(query) &&
        (!priority || task.priority === priority);

      card.style.display = show ? "" : "none";
      if (show) count++;
    });

    const countElement = $("b", column);
    if (countElement) countElement.textContent = count;
  });
}

function filterDocuments() {
  const query = ($("#documentSearch")?.value || "").toLowerCase();
  const category = $("#documentCategory")?.value || "";

  if ($("#documentList")) {
    $("#documentList").innerHTML = documentRows(data.documents.filter(doc =>
      (doc.name + " " + doc.category).toLowerCase().includes(query) &&
      (!category || doc.category === category)
    ));
  }

  if (window.lucide) window.lucide.createIcons();
}

document.addEventListener("input", event => {
  if (event.target.id === "employeeSearch") filterEmployees();
  if (event.target.id === "projectSearch") filterProjects();
  if (event.target.id === "taskSearch") filterTasks();

  if (event.target.id === "candidateSearch") {
    const query = event.target.value.toLowerCase();
    if ($("#candidateTable")) {
      $("#candidateTable").innerHTML = candidateRows(data.candidates.filter(candidate =>
        (candidate.name + " " + candidate.role + " " + candidate.stage).toLowerCase().includes(query)
      ));
    }
    if (window.lucide) window.lucide.createIcons();
  }

  if (event.target.id === "documentSearch") filterDocuments();
});

document.addEventListener("change", event => {
  if (["departmentFilter", "employeeStatusFilter"].includes(event.target.id)) filterEmployees();
  if (event.target.id === "projectStatusFilter") filterProjects();
  if (event.target.id === "taskPriorityFilter") filterTasks();
  if (event.target.id === "documentCategory") filterDocuments();

  if (event.target.classList.contains("candidate-stage")) {
    const candidate = data.candidates.find(item => item.id === event.target.dataset.id);

    if (candidate) {
      candidate.stage = event.target.value;
      saveData();
      toast("Candidate stage updated.");
    }
  }
});

/* Drag and drop tasks */

let draggedTask = null;

document.addEventListener("dragstart", event => {
  const card = event.target.closest(".kanban-task");

  if (card) {
    draggedTask = card.dataset.taskId;
    event.dataTransfer.setData("text/plain", draggedTask);
    event.dataTransfer.effectAllowed = "move";
  }
});

document.addEventListener("dragover", event => {
  const column = event.target.closest(".kanban-column");

  if (column) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }
});

document.addEventListener("drop", event => {
  const column = event.target.closest(".kanban-column");
  if (!column) return;

  event.preventDefault();

  const id = event.dataTransfer.getData("text/plain") || draggedTask;
  const task = data.tasks.find(item => item.id === id);

  if (task) {
    task.status = column.dataset.column;
    saveData();
    render();
    toast("Task status updated.");
  }

  draggedTask = null;
});

/* Start the dashboard */

render();
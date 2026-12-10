const API = "/api";
const page = location.pathname.split("/").pop();

function toast(message) {
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}
const money = value => "₹" + Number(value || 0).toLocaleString("en-IN", {maximumFractionDigits: 2});
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

async function loadDashboard() {
  try {
    const [stats, projects] = await Promise.all([request(`${API}/dashboard`), request(`${API}/projects`)]);
    for (const [id, value] of Object.entries({
      totalProjects: stats.totalProjects, ongoingProjects: stats.ongoingProjects,
      completedProjects: stats.completedProjects, totalWorkers: stats.totalWorkers,
      lowStock: stats.lowStock
    })) document.getElementById(id).textContent = value || 0;
    document.getElementById("totalExpenses").textContent = money(stats.totalExpenses);
    const tbody = document.getElementById("dashboardProjects");
    tbody.innerHTML = projects.slice(0, 6).map(p => `<tr><td>${safe(p.name)}</td><td>${safe(p.client)}</td><td>${safe(p.location)}</td><td>${money(p.budget)}</td><td><span class="status ${safe(p.status).replaceAll(" ","-")}">${safe(p.status)}</span></td></tr>`).join("") || '<tr><td colspan="5" class="empty">No projects yet. Add your first project.</td></tr>';
  } catch (e) { toast(e.message + " — check the backend and database."); }
}

const configs = {
  "projects.html": { endpoint:"projects", fields:["name","client","location","start_date","end_date","budget","status"], columns:["name","client","location","start_date","end_date","budget","status"] },
  "workers.html": { endpoint:"workers", fields:["name","role","phone","project_id","daily_rate","status"], columns:["name","role","phone","project_id","daily_rate","status"] },
  "materials.html": { endpoint:"materials", fields:["name","unit","quantity","reorder_level","unit_cost","supplier"], columns:["name","unit","quantity","reorder_level","unit_cost","supplier"] },
  "expenses.html": { endpoint:"expenses", fields:["project_id","category","description","amount","expense_date"], columns:["project_id","category","description","amount","expense_date"] },
  "schedule.html": { endpoint:"schedules", fields:["project_id","task","assigned_to","start_date","due_date","status"], columns:["project_id","task","assigned_to","start_date","due_date","status"] }
};
let records = [];
function displayValue(key, value) {
  if (["budget","daily_rate","unit_cost","amount"].includes(key)) return money(value);
  if (key === "project_id") return value ? `#${safe(value)}` : "—";
  if (key === "status") return `<span class="status ${safe(value).replaceAll(" ","-")}">${safe(value)}</span>`;
  return safe(value || "—");
}
async function loadProjectsIntoSelect() {
  const selects = [...document.querySelectorAll("#project_id")];
  if (!selects.length) return;
  const projects = await request(`${API}/projects`);
  selects.forEach(select => {
    select.innerHTML = '<option value="">Unassigned</option>' + projects.map(p => `<option value="${p.id}">${safe(p.name)}</option>`).join("");
  });
}
async function loadRecords(config) {
  records = await request(`${API}/${config.endpoint}`);
  renderRecords(config, records);
}
function renderRecords(config, list) {
  const tbody = document.getElementById("recordsBody");
  tbody.innerHTML = list.map(row => `<tr>${config.columns.map(key => `<td>${displayValue(key,row[key])}</td>`).join("")}<td><div class="actions"><button class="action-btn" data-edit="${row.id}">Edit</button><button class="action-btn delete" data-delete="${row.id}">Delete</button></div></td></tr>`).join("") || `<tr><td colspan="${config.columns.length+1}" class="empty">No records found.</td></tr>`;
}
function showForm(record = null, config) {
  document.getElementById("formPanel").hidden = false;
  document.getElementById("formTitle").textContent = record ? "Edit record" : "Add new record";
  document.getElementById("recordId").value = record?.id || "";
  config.fields.forEach(key => {
    const input = document.getElementById(key);
    if (input) input.value = record?.[key] ?? "";
  });
  document.getElementById("formPanel").scrollIntoView({behavior:"smooth",block:"start"});
}
async function initCrud(config) {
  const form = document.getElementById("recordForm");
  try { await loadProjectsIntoSelect(); await loadRecords(config); }
  catch (e) { toast(e.message + " — check the backend and database."); }
  document.getElementById("addBtn").addEventListener("click", () => showForm(null, config));
  document.getElementById("cancelBtn").addEventListener("click", () => { document.getElementById("formPanel").hidden = true; form.reset(); });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const id = document.getElementById("recordId").value;
    const payload = {};
    config.fields.forEach(key => {
      const input = document.getElementById(key);
      payload[key] = input.value === "" ? null : (input.type === "number" || input.tagName === "SELECT" && key === "project_id" ? Number(input.value) || null : input.value);
    });
    try {
      await request(`${API}/${config.endpoint}${id ? `/${id}` : ""}`, {method:id ? "PUT" : "POST", body:JSON.stringify(payload)});
      toast(id ? "Record updated successfully" : "Record added successfully");
      document.getElementById("formPanel").hidden = true;
      form.reset();
      await loadRecords(config);
    } catch (e) { toast(e.message); }
  });
  document.getElementById("recordsBody").addEventListener("click", async event => {
    const editId = event.target.dataset.edit;
    const deleteId = event.target.dataset.delete;
    if (editId) {
      const row = records.find(item => item.id === Number(editId));
      showForm(row, config);
    }
    if (deleteId && confirm("Delete this record? This cannot be undone.")) {
      try { await request(`${API}/${config.endpoint}/${deleteId}`, {method:"DELETE"}); toast("Record deleted"); await loadRecords(config); }
      catch (e) { toast(e.message); }
    }
  });
  document.getElementById("searchInput").addEventListener("input", event => {
    const term = event.target.value.toLowerCase();
    renderRecords(config, records.filter(row => Object.values(row).some(v => String(v ?? "").toLowerCase().includes(term))));
  });
}
if (page === "dashboard.html") loadDashboard();
else if (configs[page]) initCrud(configs[page]);

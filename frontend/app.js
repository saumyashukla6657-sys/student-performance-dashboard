// Starter sample data so the Frontend works immediately before Phase 2 (Backend)
// Once you run the Python backend in Phase 2, app.js will automatically load ../data/records.json!
const STARTER_DATA = [
  { id: "ENR001", sid: "STU1001", name: "Aarav Sharma", code: "CS101", cname: "Intro to Python", dept: "Computer Science", term: "2025-Fall", attNo: 1, att: 92.5, marks: 84, grade: "A", pass: 1, w: false, rep: false, miss: false },
  { id: "ENR002", sid: "STU1002", name: "Ananya Verma", code: "CS101", cname: "Intro to Python", dept: "Computer Science", term: "2025-Fall", attNo: 1, att: 38.0, marks: null, grade: "W", pass: null, w: true, rep: false, miss: false },
  { id: "ENR003", sid: "STU1003", name: "Rohan Gupta", code: "CS101", cname: "Intro to Python", dept: "Computer Science", term: "2026-Spring", attNo: 2, att: 78.0, marks: 66, grade: "B", pass: 1, w: false, rep: true, miss: false },
  { id: "ENR004", sid: "STU1004", name: "Priya Patel", code: "MATH201", cname: "Probability & Statistics", dept: "Mathematics", term: "2025-Fall", attNo: 1, att: 64.0, marks: 35, grade: "F", pass: 0, w: false, rep: false, miss: false },
  { id: "ENR005", sid: "STU1005", name: "Vikram Singh", code: "MATH201", cname: "Probability & Statistics", dept: "Mathematics", term: "2026-Spring", attNo: 1, att: 81.0, marks: null, grade: "I", pass: 0, w: false, rep: false, miss: true },
  { id: "ENR006", sid: "STU1006", name: "Neha Mehta", code: "MATH201", cname: "Probability & Statistics", dept: "Mathematics", term: "2026-Spring", attNo: 1, att: 88.0, marks: 74, grade: "B", pass: 1, w: false, rep: false, miss: false },
  { id: "ENR007", sid: "STU1007", name: "Kabir Nair", code: "HR105", cname: "Organizational Behavior", dept: "HR & Education", term: "2025-Fall", attNo: 1, att: 95.0, marks: 89, grade: "A", pass: 1, w: false, rep: false, miss: false },
  { id: "ENR008", sid: "STU1008", name: "Ishita Iyer", code: "HR105", cname: "Organizational Behavior", dept: "HR & Education", term: "2026-Spring", attNo: 1, att: 90.0, marks: 82, grade: "A", pass: 1, w: false, rep: false, miss: false },
  { id: "ENR009", sid: "STU1009", name: "Arjun Kapoor", code: "EDU102", cname: "Educational Psychology", dept: "HR & Education", term: "2025-Fall", attNo: 1, att: 86.0, marks: 79, grade: "B", pass: 1, w: false, rep: false, miss: false },
  { id: "ENR010", sid: "STU1010", name: "Meera Joshi", code: "ENG101", cname: "Academic Writing", dept: "Humanities", term: "2026-Spring", attNo: 1, att: 91.0, marks: 85, grade: "A", pass: 1, w: false, rep: false, miss: false },
  { id: "ENR011", sid: "STU1011", name: "Siddharth Rao", code: "STAT220", cname: "Statistical Modeling", dept: "Mathematics", term: "2025-Fall", attNo: 2, att: 60.0, marks: 38, grade: "F", pass: 0, w: false, rep: true, miss: false },
  { id: "ENR012", sid: "STU1012", name: "Diya Kulkarni", code: "CS310", cname: "Data Visualization & BI", dept: "Computer Science", term: "2026-Spring", attNo: 1, att: 93.0, marks: 88, grade: "A", pass: 1, w: false, rep: false, miss: false }
];

let RAW_DATA = [];
let charts = {};

function populateDropdowns() {
  const deptSel = document.getElementById('filter-dept');
  deptSel.innerHTML = '<option value="ALL">All Departments</option>';
  [...new Set(RAW_DATA.map(r => r.dept))].sort().forEach(d => {
    const opt = document.createElement('option');
    opt.value = d; opt.textContent = d;
    deptSel.appendChild(opt);
  });

  const courseSel = document.getElementById('filter-course');
  courseSel.innerHTML = '<option value="ALL">All Courses</option>';
  [...new Map(RAW_DATA.map(r => [r.code, r.cname])).entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .forEach(([code, cname]) => {
      const opt = document.createElement('option');
      opt.value = code; opt.textContent = `${code} — ${cname}`;
      courseSel.appendChild(opt);
    });
}

function getFiltered() {
  const term = document.getElementById('filter-term').value;
  const dept = document.getElementById('filter-dept').value;
  const course = document.getElementById('filter-course').value;
  return RAW_DATA.filter(r =>
    (term === 'ALL' || r.term === term) &&
    (dept === 'ALL' || r.dept === dept) &&
    (course === 'ALL' || r.code === course)
  );
}

function computePassRate(rows, excludeWithdrawn) {
  const pool = excludeWithdrawn ? rows.filter(r => !r.w) : rows;
  if (!pool.length) return 0;
  return (pool.filter(r => r.pass === 1).length / pool.length) * 100;
}

function renderAll() {
  const rows = getFiltered();
  const exclW = document.getElementById('toggle-withdrawn').checked;

  const withdrawnCnt = rows.filter(r => r.w).length;
  const repeatCnt = rows.filter(r => r.rep).length;
  const missingCnt = rows.filter(r => r.miss).length;
  const activeRows = rows.filter(r => !r.w);
  const passRate = computePassRate(rows, exclW);
  const avgAtt = activeRows.length ? activeRows.reduce((s, r) => s + r.att, 0) / activeRows.length : 0;

  document.getElementById('kpi-pass-rate').textContent = passRate.toFixed(1) + '%';
  document.getElementById('kpi-pass-sub').textContent = exclW ? 'Excl. withdrawn' : 'Incl. withdrawn';
  document.getElementById('kpi-attendance').textContent = avgAtt.toFixed(1) + '%';
  document.getElementById('kpi-enrolled').textContent = rows.length;
  document.getElementById('kpi-withdrawn').textContent = withdrawnCnt;
  document.getElementById('kpi-repeat').textContent = repeatCnt;
  document.getElementById('kpi-missing').textContent = missingCnt;

  document.getElementById('dq-withdrawn').textContent = withdrawnCnt;
  document.getElementById('dq-repeat').textContent = repeatCnt;
  document.getElementById('dq-missing').textContent = missingCnt;

  renderCharts(rows, exclW);
  renderVerificationTable(exclW);
  renderDrilldown(rows);
}

function renderCharts(rows, exclW) {
  const courses = [...new Set(rows.map(r => r.code))].sort();
  const terms = ['2025-Fall', '2026-Spring'];

  if (charts.courseTerm) charts.courseTerm.destroy();
  charts.courseTerm = new Chart(document.getElementById('chart-course-term'), {
    type: 'bar',
    data: {
      labels: courses,
      datasets: terms.map((t, idx) => ({
        label: t,
        data: courses.map(c => Number(computePassRate(rows.filter(r => r.code === c && r.term === t), exclW).toFixed(1))),
        backgroundColor: idx === 0 ? 'rgba(99, 102, 241, 0.78)' : 'rgba(16, 185, 129, 0.78)',
        borderRadius: 6
      }))
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100, ticks: { callback: v => v + '%' } } }
    }
  });

  const courseRates = courses.map(c => ({
    code: c,
    rate: Number(computePassRate(rows.filter(r => r.code === c), exclW).toFixed(1))
  })).sort((a, b) => b.rate - a.rate);

  const top5 = courseRates.slice(0, 5);
  const bot5 = courseRates.slice(-5).filter(x => !top5.some(t => t.code === x.code));
  const combined = [...top5, ...bot5];

  if (charts.topBottom) charts.topBottom.destroy();
  charts.topBottom = new Chart(document.getElementById('chart-top-bottom'), {
    type: 'bar',
    data: {
      labels: combined.map(x => x.code),
      datasets: [{
        label: 'Pass Rate %',
        data: combined.map(x => x.rate),
        backgroundColor: combined.map((_, i) => i < top5.length ? 'rgba(16, 185, 129, 0.8)' : 'rgba(244, 63, 94, 0.75)'),
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y', responsive: true, maintainAspectRatio: false,
      onClick: (_, els) => { if (els.length) drillToCourse(combined[els[0].index].code); },
      scales: { x: { beginAtZero: true, max: 100, ticks: { callback: v => v + '%' } } },
      plugins: { legend: { display: false } }
    }
  });

  const gradeOrder = ['A', 'B', 'C', 'D', 'F', 'W', 'I'];
  if (charts.grades) charts.grades.destroy();
  charts.grades = new Chart(document.getElementById('chart-grades'), {
    type: 'doughnut',
    data: {
      labels: gradeOrder,
      datasets: [{
        data: gradeOrder.map(g => rows.filter(r => r.grade === g).length),
        backgroundColor: ['#10b981', '#38bdf8', '#6366f1', '#f59e0b', '#f43f5e', '#94a3b8', '#fb7185'],
        borderWidth: 2, borderColor: '#ffffff'
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right' } } }
  });
}

function renderVerificationTable(exclW) {
  const term = document.getElementById('filter-term').value;
  const tbody = document.getElementById('verify-table-body');
  tbody.innerHTML = '';

  ['CS101', 'MATH201', 'HR105'].forEach(code => {
    const sub = RAW_DATA.filter(r => r.code === code && (term === 'ALL' || r.term === term));
    const w = sub.filter(r => r.w).length;
    const elig = exclW ? sub.length - w : sub.length;
    const passed = sub.filter(r => r.pass === 1).length;
    const pr = elig ? ((passed / elig) * 100).toFixed(2) : '0.00';

    const tr = document.createElement('tr');
    tr.className = 'hover:bg-indigo-50/50 cursor-pointer transition';
    tr.onclick = () => drillToCourse(code);
    tr.innerHTML = `
      <td class="py-3 px-3 font-semibold text-indigo-700">${code}</td>
      <td class="py-3 px-3 text-right">${sub.length}</td>
      <td class="py-3 px-3 text-right text-amber-600 font-medium">${w}</td>
      <td class="py-3 px-3 text-right font-medium">${elig}</td>
      <td class="py-3 px-3 text-right text-emerald-600 font-semibold">${passed}</td>
      <td class="py-3 px-3 text-right font-bold text-slate-800">${pr}%</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderDrilldown(rows) {
  const q = document.getElementById('search-student').value.trim().toLowerCase();
  const edge = document.getElementById('filter-edge').value;

  const filtered = rows.filter(r => {
    const matchQ = !q || r.name.toLowerCase().includes(q) || r.sid.toLowerCase().includes(q) || r.code.toLowerCase().includes(q);
    const matchE =
      edge === 'ALL' ||
      (edge === 'PASS' && r.pass === 1) ||
      (edge === 'FAIL' && r.pass === 0 && !r.miss) ||
      (edge === 'WITHDRAWN' && r.w) ||
      (edge === 'REPEAT' && r.rep) ||
      (edge === 'MISSING' && r.miss);
    return matchQ && matchE;
  });

  document.getElementById('drilldown-count').textContent = `Showing ${filtered.length} student records`;
  const tbody = document.getElementById('drilldown-tbody');
  tbody.innerHTML = '';

  filtered.slice(0, 150).forEach(r => {
    const badges = [];
    if (r.w) badges.push('<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">🚪 Withdrawn</span>');
    if (r.rep) badges.push(`<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800">🔁 Repeat #${r.attNo}</span>`);
    if (r.miss) badges.push('<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">⚠️ Missing</span>');
    if (!badges.length) badges.push('<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">✅ Regular</span>');

    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-50/80 transition';
    tr.innerHTML = `
      <td class="py-2.5 px-3"><div class="font-semibold text-slate-800">${r.name}</div><div class="text-xs text-slate-400">${r.sid}</div></td>
      <td class="py-2.5 px-3"><div class="font-medium text-slate-700">${r.code}</div><div class="text-xs text-slate-400">${r.cname}</div></td>
      <td class="py-2.5 px-3 text-xs font-medium text-slate-600">${r.term}</td>
      <td class="py-2.5 px-3">
        <div class="flex items-center gap-2">
          <div class="w-16 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full rounded-full ${r.att >= 75 ? 'bg-emerald-500' : 'bg-amber-500'}" style="width:${r.att}%"></div>
          </div>
          <span class="text-xs font-semibold text-slate-700">${r.att}%</span>
        </div>
      </td>
      <td class="py-2.5 px-3 text-right font-semibold text-slate-800">${r.marks === null ? '—' : r.marks}</td>
      <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-md text-xs font-bold bg-indigo-50 text-indigo-700">${r.grade}</span></td>
      <td class="py-2.5 px-3"><div class="flex flex-wrap gap-1">${badges.join('')}</div></td>
    `;
    tbody.appendChild(tr);
  });
}

function drillToCourse(code) {
  document.getElementById('filter-course').value = code;
  renderAll();
  switchTab('drilldown');
}

function switchTab(tab) {
  ['overview', 'drilldown', 'quality', 'arch'].forEach(t => {
    document.getElementById('view-' + t).classList.toggle('hidden', t !== tab);
    document.getElementById('tab-' + t).classList.toggle('active', t === tab);
  });
}

function resetFilters() {
  document.getElementById('filter-term').value = 'ALL';
  document.getElementById('filter-dept').value = 'ALL';
  document.getElementById('filter-course').value = 'ALL';
  document.getElementById('toggle-withdrawn').checked = true;
  document.getElementById('search-student').value = '';
  document.getElementById('filter-edge').value = 'ALL';
  renderAll();
}

window.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('../data/records.json');
    RAW_DATA = res.ok ? await res.json() : STARTER_DATA;
  } catch {
    RAW_DATA = STARTER_DATA;
  }
  populateDropdowns();
  ['filter-term', 'filter-dept', 'filter-course', 'toggle-withdrawn', 'search-student', 'filter-edge']
    .forEach(id => document.getElementById(id).addEventListener('input', renderAll));
  renderAll();
});
async function fetchList(q = '') {
  const url = '/api/enquiries' + (q ? '?q=' + encodeURIComponent(q) : '');
  const res = await fetch(url);
  return res.json();
}

function renderRow(tbody, e) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${e._id || e.id}</td>
    <td>${[e.first_name, e.middle_name, e.last_name].filter(Boolean).join(' ')}</td>
    <td>${e.class || ''}</td>
    <td>${e.mobile_student || ''}</td>
    <td>${e.mobile_parent || ''}</td>
    <td>${e.created_at ? new Date(e.created_at).toLocaleString() : ''}</td>
    <td><button data-id="${e._id || e.id}" class="view btn ghost">View</button></td>
  `;
  tbody.appendChild(tr);
}

function renderList(rows) {
  const tbody = document.querySelector('#results tbody');
  tbody.innerHTML = '';
  rows.forEach(r => renderRow(tbody, r));
  document.getElementById('count').textContent = `Showing ${rows.length} record(s)`;
}

async function load(q = '') {
  const rows = await fetchList(q);
  renderList(rows);
}

document.getElementById('btnSearch').addEventListener('click', () => {
  const q = document.getElementById('search').value.trim();
  load(q);
});
document.getElementById('btnRefresh').addEventListener('click', () => {
  document.getElementById('search').value = '';
  load();
});

document.querySelector('#results tbody').addEventListener('click', async (ev) => {
  if (ev.target.matches('button.view')) {
    const id = ev.target.dataset.id;
    const res = await fetch(`/api/enquiries/${id}`);
    const row = await res.json();
    const detail = document.getElementById('detail');
    detail.innerHTML = `<h3>Detail for ID ${row._id || row.id}</h3>
      <div><strong>Name:</strong> ${[row.first_name,row.middle_name,row.last_name].filter(Boolean).join(' ')}</div>
      <div><strong>Class:</strong> ${row.class || ''}</div>
      <div><strong>Mobile (Student):</strong> ${row.mobile_student || ''}</div>
      <div><strong>Mobile (Parent):</strong> ${row.mobile_parent || ''}</div>
      <div><strong>Medium:</strong> ${(row.medium||[]).join(', ')}</div>
      <div><strong>Foundation:</strong> ${(row.foundation||[]).join(', ')}</div>
      <div><strong>Courses:</strong> ${(row.courses||[]).join(', ')}</div>
      <div><strong>Known By:</strong> ${(row.known_by||[]).join(', ')}</div>
      <div><strong>Remark:</strong> ${row.remark || ''}</div>
      <div><strong>Counselling Points:</strong> ${(row.counselling_points||[]).join(', ')}</div>
      <div><strong>Parent Feedback:</strong> ${row.parent_feedback || ''}</div>
      <div><strong>Counselling Notices:</strong> ${(row.counselling_notices||[]).join(', ')}</div>
      <pre style="margin-top:10px;background:#f7fafc;padding:10px;border-radius:6px;">${JSON.stringify(row, null, 2)}</pre>`;
  }
});

// initial load
load();
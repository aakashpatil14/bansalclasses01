document.getElementById('enquiryForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const form = ev.target;
  const formData = new FormData(form);

  const collect = (name) => {
    return Array.from(form.querySelectorAll(`[name="${name}"]`))
      .filter(el => el.type !== 'checkbox' || el.checked)
      .map(el => el.value)
      .filter(Boolean);
  };

  const payload = {
    first_name: formData.get('first_name'),
    middle_name: formData.get('middle_name'),
    last_name: formData.get('last_name'),
    class: formData.get('class'),
    college_school: formData.get('college_school'),
    last_year_percent: formData.get('last_year_percent'),
    medium: collect('mediums'),
    dob: formData.get('dob'),
    mobile_parent: formData.get('mobile_parent'),
    mobile_student: formData.get('mobile_student'),
    whatsapp: formData.get('whatsapp'),
    father_occupation: formData.get('father_occupation'),
    address: formData.get('address'),
    foundation: collect('foundation'),
    courses: collect('courses'),
    known_by: collect('known_by'),
    remark: formData.get('remark') || '',

    // counselling fields
    counselling_points: collect('counselling_points'),
    parent_feedback: formData.get('parent_feedback') || '',
    counselling_notices: collect('counselling_notices'),
  };

  try {
    const resp = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await resp.json();
    const statusEl = document.getElementById('status');
    if (data && data.success) {
      statusEl.textContent = 'Enquiry submitted. ID: ' + data.id;
      statusEl.className = 'status success';
      form.reset();
    } else {
      statusEl.textContent = 'Error submitting enquiry';
      statusEl.className = 'status error';
    }
  } catch (err) {
    console.error(err);
    const statusEl = document.getElementById('status');
    statusEl.textContent = 'Network error';
    statusEl.className = 'status error';
  }
});
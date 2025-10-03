// Simple frontend-only booking app
(function(){
  const teachers = [
    { id: 't1', name: 'Dr. Anita Sharma', subject: 'Mathematics', rate: '₹500/hr' },
    { id: 't2', name: 'Mr. Rajesh Kumar', subject: 'Physics', rate: '₹450/hr' },
    { id: 't3', name: 'Ms. Priya Singh', subject: 'Chemistry', rate: '₹480/hr' },
    { id: 't4', name: 'Prof. Suresh Patel', subject: 'Computer Science', rate: '₹600/hr' }
  ];

  const $teacherList = document.getElementById('teacherList');
  const $teacherSelect = document.getElementById('teacherSelect');
  const $bookings = document.getElementById('bookings');
  const $form = document.getElementById('bookingForm');
  const $clearBtn = document.getElementById('clearBtn');

  function tInitials(name){
    return name.split(' ').slice(0,2).map(n=>n[0]||'').join('').toUpperCase();
  }

  function renderTeachers(){
    $teacherList.innerHTML = '';
    $teacherSelect.innerHTML = '<option value="">-- select --</option>';
    teachers.forEach(t=>{
      const el = document.createElement('div');
      el.className = 'teacher';
      el.innerHTML = `<div class="avatar">${tInitials(t.name)}</div>
        <div class="meta"><div class="name">${t.name}</div><div class="sub">${t.subject}</div></div>
        <div class="rate">${t.rate}</div>`;
      $teacherList.appendChild(el);

      const opt = document.createElement('option');
      opt.value = t.id; opt.textContent = `${t.name} — ${t.subject}`;
      $teacherSelect.appendChild(opt);
    });
  }

  function loadBookings(){
    try{ return JSON.parse(localStorage.getItem('bookings:v1')||'[]'); }catch(e){ return [] }
  }

  function saveBookings(list){
    localStorage.setItem('bookings:v1', JSON.stringify(list));
  }

  function renderBookings(){
    const list = loadBookings();
    $bookings.innerHTML = '';
    if(!list.length){
      $bookings.innerHTML = '<div class="muted">No bookings yet.</div>';
      return;
    }
    list.forEach(b => {
      const el = document.createElement('div');
      el.className = 'booking';
      const teacher = teachers.find(t=>t.id===b.teacherId) || {name:'Unknown'};
      el.innerHTML = `<div class="meta"><div><strong>${b.student}</strong> — <span class="muted">${teacher.name}</span></div><div>${b.date} ${b.time}</div></div>
        <div style="margin-top:8px;color:var(--muted)">${b.notes||''}</div>
        <div style="margin-top:8px;text-align:right"><button data-id="${b.id}" class="btn">Cancel</button></div>`;
      $bookings.appendChild(el);
    });

    // attach cancel handlers
    $bookings.querySelectorAll('button[data-id]').forEach(btn=>{
      btn.addEventListener('click', e=>{
        const id = e.target.getAttribute('data-id');
        if(!confirm('Cancel this booking?')) return;
        const updated = loadBookings().filter(x=>x.id!==id);
        saveBookings(updated);
        renderBookings();
      });
    });
  }

  $form.addEventListener('submit', e=>{
    e.preventDefault();
    const student = document.getElementById('studentName').value.trim();
    const teacherId = document.getElementById('teacherSelect').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value.trim();

    if(!student || !teacherId || !date || !time){
      alert('Please fill all required fields');
      return;
    }

    const bookings = loadBookings();
    const newBooking = {
      id: 'b_' + Date.now(),
      student, teacherId, date, time, notes
    };

    bookings.unshift(newBooking);
    saveBookings(bookings);
    $form.reset();
    renderBookings();
  });

  $clearBtn.addEventListener('click', ()=>{
    if(confirm('Clear all bookings?')){
      saveBookings([]);
      renderBookings();
    }
  });

  // init
  renderTeachers();
  renderBookings();
})();

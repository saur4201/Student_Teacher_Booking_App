import React, { useState } from 'react'

function todayDate(){
  const d = new Date();
  const mm = String(d.getMonth()+1).padStart(2,'0');
  const dd = String(d.getDate()).padStart(2,'0');
  return `${d.getFullYear()}-${mm}-${dd}`
}

export default function BookingForm({teachers,onCreate,existing=[]}){
  const [student,setStudent] = useState('')
  const [teacherId,setTeacherId] = useState('')
  const [date,setDate] = useState('')
  const [time,setTime] = useState('')
  const [notes,setNotes] = useState('')
  const [error,setError] = useState('')

  function handleSubmit(e){
    e.preventDefault(); setError('')
    if(!student || !teacherId || !date || !time){ setError('Please fill required fields'); return }
    // prevent past date
    if(date < todayDate()){ setError('Cannot book a past date'); return }
    // conflict: same teacher, same date & time
    const conflict = existing.find(b => b.teacherId===teacherId && b.date===date && b.time===time)
    if(conflict){ setError('Selected teacher already has a booking at this time'); return }

    const booking = { id: 'b_'+Date.now(), student, teacherId, date, time, notes }
    onCreate(booking)
    setStudent(''); setTeacherId(''); setDate(''); setTime(''); setNotes('')
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      {error && <div className="form-error" role="alert">{error}</div>}
      <label>Student name
        <input value={student} onChange={e=>setStudent(e.target.value)} required />
      </label>
      <label>Choose teacher
        <select value={teacherId} onChange={e=>setTeacherId(e.target.value)} required>
          <option value="">-- select --</option>
          {teachers.map(t => <option key={t.id} value={t.id}>{t.name} — {t.subject}</option>)}
        </select>
      </label>
      <label>Date
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} required />
      </label>
      <label>Time
        <input type="time" value={time} onChange={e=>setTime(e.target.value)} required />
      </label>
      <label>Notes (optional)
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={3} />
      </label>
      <div className="form-actions">
        <button className="btn primary" type="submit">Book Session</button>
      </div>
    </form>
  )
}

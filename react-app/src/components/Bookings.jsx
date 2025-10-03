import React from 'react'

export default function Bookings({bookings, teachers, onCancel}){
  if(!bookings || bookings.length===0) return <div className="muted">No bookings yet.</div>
  const findTeacher = id => teachers.find(t=>t.id===id) || {name:'Unknown'}
  return (
    <div className="bookings">
      {bookings.map(b => (
        <div key={b.id} className="booking">
          <div className="meta"><div><strong>{b.student}</strong> — <span className="muted">{findTeacher(b.teacherId).name}</span></div><div>{b.date} {b.time}</div></div>
          <div style={{marginTop:8,color:'var(--muted)'}}>{b.notes}</div>
          <div style={{marginTop:8,textAlign:'right'}}><button className="btn" onClick={()=>onCancel(b.id)}>Cancel</button></div>
        </div>
      ))}
    </div>
  )
}

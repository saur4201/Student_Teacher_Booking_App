import React from 'react'

export default function TeacherList({teachers}){
  const initials = name => name.split(' ').slice(0,2).map(n=>n[0]).join('').toUpperCase()
  return (
    <div className="teacher-list">
      {teachers.map(t=> (
        <div key={t.id} className="teacher">
          <div className="avatar">{initials(t.name)}</div>
          <div className="meta">
            <div className="name">{t.name}</div>
            <div className="sub">{t.subject}</div>
          </div>
          <div className="rate">{t.rate}</div>
        </div>
      ))}
    </div>
  )
}

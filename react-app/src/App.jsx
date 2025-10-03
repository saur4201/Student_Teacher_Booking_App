import React, { useEffect, useState } from 'react'
import TeacherList from './components/TeacherList'
import BookingForm from './components/BookingForm'
import Bookings from './components/Bookings'

const TEACHERS = [
  { id: 't1', name: 'Dr. Anita Sharma', subject: 'Mathematics', rate: '₹500/hr' },
  { id: 't2', name: 'Mr. Rajesh Kumar', subject: 'Physics', rate: '₹450/hr' },
  { id: 't3', name: 'Ms. Priya Singh', subject: 'Chemistry', rate: '₹480/hr' },
  { id: 't4', name: 'Prof. Suresh Patel', subject: 'Computer Science', rate: '₹600/hr' }
]

function useBookings(){
  const [bookings, setBookings] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('rt:bookings')||'[]') }catch(e){ return [] }
  })
  useEffect(()=>{ localStorage.setItem('rt:bookings', JSON.stringify(bookings)) },[bookings])
  return [bookings, setBookings]
}

export default function App(){
  const [bookings, setBookings] = useBookings()

  function addBooking(b){
    setBookings(prev => [b, ...prev])
  }

  function removeBooking(id){
    setBookings(prev => prev.filter(x=>x.id!==id))
  }

  return (
    <div className="app">
      <header className="app-header container">
        <h1>Student - Teacher Booking (React)</h1>
      </header>
      <main className="container grid">
        <section className="panel">
          <h2>Teachers</h2>
          <TeacherList teachers={TEACHERS} />
        </section>
        <section className="panel">
          <h2>New Booking</h2>
          <BookingForm teachers={TEACHERS} onCreate={addBooking} existing={bookings} />
        </section>
        <section className="panel bookings-panel">
          <h2>Bookings</h2>
          <Bookings bookings={bookings} teachers={TEACHERS} onCancel={removeBooking} />
        </section>
      </main>
    </div>
  )
}

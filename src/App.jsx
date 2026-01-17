import { useState } from 'react'
import './App.css'
import Landing from './components/Landing'
import Services from './components/Services'
import Trainers from './components/Trainers'
import ClassSchedule from './components/ClassSchedule'
import Booking from './components/Booking'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [bookingData, setBookingData] = useState(null)

  const trainers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      specialization: 'Strength Training',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      bio: 'Certified Personal Trainer with 8+ years of experience in India',
      classes: ['Strength Training', 'HIIT Bootcamp'],
      rating: 4.8
    },
    {
      id: 2,
      name: 'Priya Sharma',
      specialization: 'Yoga & Flexibility',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
      bio: 'Certified Yoga Instructor specializing in flexibility and mindfulness',
      classes: ['Yoga Flow', 'Pilates'],
      rating: 4.9
    },
    {
      id: 3,
      name: 'Arjun Patel',
      specialization: 'Cardio & Conditioning',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
      bio: 'Endurance Coach and Group Fitness Instructor',
      classes: ['Spinning', 'Cardio Blast'],
      rating: 4.7
    },
    {
      id: 4,
      name: 'Neha Singh',
      specialization: 'Functional Fitness',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
      bio: 'Functional Movement Specialist and CrossFit Coach',
      classes: ['Functional Training', 'CrossFit Basics'],
      rating: 4.9
    }
  ]

  const services = [
    {
      id: 1,
      name: 'Personal Training',
      description: 'One-on-one customized workout sessions tailored to your goals',
      price: '₹1,500/session',
      duration: '60 minutes'
    },
    {
      id: 2,
      name: 'Group Classes',
      description: 'High-energy group fitness classes with certified instructors',
      price: '₹500/month',
      duration: 'Unlimited access'
    },
    {
      id: 3,
      name: 'Nutrition Coaching',
      description: 'Personalized meal plans and nutrition guidance',
      price: '₹1,000/session',
      duration: '30 minutes'
    },
    {
      id: 4,
      name: 'Fitness Assessment',
      description: 'Comprehensive fitness evaluation and goal setting',
      price: '₹2,000',
      duration: '90 minutes'
    },
    {
      id: 5,
      name: 'Boot Camp Training',
      description: 'Intense group training combining cardio and strength',
      price: '₹700/session',
      duration: '45 minutes'
    },
    {
      id: 6,
      name: 'Virtual Training',
      description: 'Online personal training sessions from the comfort of home',
      price: '₹1,200/session',
      duration: '60 minutes'
    }
  ]

  const classes = [
    { id: 1, name: 'Strength Training', trainer: 'Alex Johnson', time: 'Mon, Wed, Fri - 6:00 PM', capacity: 12, enrolled: 8 },
    { id: 2, name: 'Yoga Flow', trainer: 'Maria Garcia', time: 'Tue, Thu - 9:00 AM', capacity: 20, enrolled: 15 },
    { id: 3, name: 'HIIT Bootcamp', trainer: 'Alex Johnson', time: 'Mon, Wed, Fri - 7:00 PM', capacity: 15, enrolled: 14 },
    { id: 4, name: 'Spinning', trainer: 'James Wilson', time: 'Sat, Sun - 10:00 AM', capacity: 25, enrolled: 22 },
    { id: 5, name: 'Pilates', trainer: 'Maria Garcia', time: 'Tue, Thu - 6:30 PM', capacity: 18, enrolled: 16 },
    { id: 6, name: 'Functional Training', trainer: 'Sarah Lee', time: 'Mon, Wed - 5:30 PM', capacity: 16, enrolled: 10 },
  ]

  const handleBooking = (booking) => {
    setBookingData(booking)
    setCurrentPage('booking')
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="logo">FitZone Gym</h1>
          <p className="tagline">Transform Your Body, Transform Your Life</p>
          <nav className="header-nav">
            <button 
              className={`nav-btn ${currentPage === 'landing' ? 'active' : ''}`}
              onClick={() => setCurrentPage('landing')}
            >
              Home
            </button>
            <button 
              className={`nav-btn ${currentPage === 'services' ? 'active' : ''}`}
              onClick={() => setCurrentPage('services')}
            >
              Services
            </button>
            <button 
              className={`nav-btn ${currentPage === 'trainers' ? 'active' : ''}`}
              onClick={() => setCurrentPage('trainers')}
            >
              Trainers
            </button>
            <button 
              className={`nav-btn ${currentPage === 'classes' ? 'active' : ''}`}
              onClick={() => setCurrentPage('classes')}
            >
              Classes
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {currentPage === 'landing' && <Landing onExplore={() => setCurrentPage('services')} />}
        {currentPage === 'services' && <Services services={services} onBook={handleBooking} />}
        {currentPage === 'trainers' && <Trainers trainers={trainers} />}
        {currentPage === 'classes' && <ClassSchedule classes={classes} onBook={handleBooking} />}
        {currentPage === 'booking' && <Booking data={bookingData} />}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 FitZone Gym. All rights reserved. | Transform your fitness journey today!</p>
      </footer>
    </div>
  )
}

export default App

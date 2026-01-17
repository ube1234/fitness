import { useState } from 'react'
import './WorkoutTracker.css'

function WorkoutTracker({ clients, workouts, onAddWorkout }) {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    clientId: '',
    exercise: '',
    sets: 3,
    reps: 10,
    weight: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.clientId && formData.exercise && formData.weight) {
      onAddWorkout({
        ...formData,
        sets: parseInt(formData.sets),
        reps: parseInt(formData.reps),
        weight: parseInt(formData.weight)
      })
      setFormData({ clientId: '', exercise: '', sets: 3, reps: 10, weight: '' })
      setShowForm(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // Group workouts by client
  const workoutsByClient = clients.map(client => ({
    client,
    clientWorkouts: workouts.filter(w => w.clientId === client.id)
  }))

  return (
    <div className="workout-tracker">
      <div className="tracker-header">
        <h2>Workout Tracker</h2>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Log Workout'}
        </button>
      </div>

      {showForm && (
        <form className="workout-form" onSubmit={handleSubmit}>
          <select
            name="clientId"
            value={formData.clientId}
            onChange={handleChange}
            required
          >
            <option value="">Select Client</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="exercise"
            placeholder="Exercise Name (e.g., Bench Press)"
            value={formData.exercise}
            onChange={handleChange}
            required
          />

          <div className="form-row">
            <input
              type="number"
              name="sets"
              min="1"
              placeholder="Sets"
              value={formData.sets}
              onChange={handleChange}
            />
            <input
              type="number"
              name="reps"
              min="1"
              placeholder="Reps"
              value={formData.reps}
              onChange={handleChange}
            />
            <input
              type="number"
              name="weight"
              min="0"
              placeholder="Weight (lbs)"
              value={formData.weight}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">Log Workout</button>
        </form>
      )}

      <div className="workouts-container">
        {workoutsByClient.length > 0 ? (
          workoutsByClient.map(({ client, clientWorkouts }) => (
            <div key={client.id} className="client-workouts">
              <h3>{client.name}</h3>
              {clientWorkouts.length > 0 ? (
                <div className="workout-cards">
                  {clientWorkouts.map(workout => (
                    <div key={workout.id} className="workout-card">
                      <div className="exercise-name">{workout.exercise}</div>
                      <div className="exercise-stats">
                        <span>{workout.sets} sets</span>
                        <span>{workout.reps} reps</span>
                        <span>{workout.weight} lbs</span>
                      </div>
                      <div className="exercise-date">{workout.date}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-workouts">No workouts logged yet</p>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>No clients to log workouts for. Add clients first!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default WorkoutTracker

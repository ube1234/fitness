import './Dashboard.css'

function Dashboard({ clients, workouts }) {
  const totalClients = clients.length
  const todayWorkouts = workouts.filter(w => w.date === new Date().toISOString().split('T')[0]).length

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      
      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Clients</h3>
          <p className="stat-number">{totalClients}</p>
        </div>
        <div className="stat-card">
          <h3>Total Workouts Logged</h3>
          <p className="stat-number">{workouts.length}</p>
        </div>
        <div className="stat-card">
          <h3>Today's Sessions</h3>
          <p className="stat-number">{todayWorkouts}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h3>Recent Workouts</h3>
        {workouts.length > 0 ? (
          <div className="workout-list">
            {workouts.slice(-5).reverse().map(workout => {
              const client = clients.find(c => c.id === workout.clientId)
              return (
                <div key={workout.id} className="workout-item">
                  <div className="workout-info">
                    <strong>{client?.name}</strong> - {workout.exercise}
                  </div>
                  <div className="workout-details">
                    {workout.sets} x {workout.reps} @ {workout.weight}lbs
                  </div>
                  <div className="workout-date">{workout.date}</div>
                </div>
              )
            })}
          </div>
        ) : (
          <p>No workouts logged yet</p>
        )}
      </div>

      <div className="dashboard-section">
        <h3>Your Clients</h3>
        {clients.length > 0 ? (
          <div className="clients-list">
            {clients.map(client => (
              <div key={client.id} className="client-item">
                <div className="client-name">{client.name}</div>
                <div className="client-goal">{client.goal}</div>
              </div>
            ))}
          </div>
        ) : (
          <p>No clients yet</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard

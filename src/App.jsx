import { useEffect, useMemo, useState } from 'react'
import GoalInput from './components/GoalInput'
import GoalList from './components/GoalList'
import './App.css'

function App() {
  const [goals, setGoals] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadGoals = () => {
      try {
        const storedGoals = localStorage.getItem('goal-manager-goals')

        if (storedGoals) {
          setGoals(JSON.parse(storedGoals))
        }
      } catch (error) {
        console.error('Unable to load goals:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadGoals()
  }, [])

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('goal-manager-goals', JSON.stringify(goals))
    }
  }, [goals, isLoading])

  const addGoal = (goalText) => {
    const newGoal = {
      id: Date.now(),
      text: goalText,
      done: false,
    }

    setGoals((currentGoals) => [newGoal, ...currentGoals])
  }

  const toggleGoalDone = (goalId) => {
    setGoals((currentGoals) =>
      currentGoals.map((goal) =>
        goal.id === goalId ? { ...goal, done: !goal.done } : goal,
      ),
    )
  }

  const deleteGoal = (goalId) => {
    setGoals((currentGoals) => currentGoals.filter((goal) => goal.id !== goalId))
  }

  const completedCount = useMemo(
    () => goals.filter((goal) => goal.done).length,
    [goals],
  )

  return (
    <main className="page-shell">
      <section className="goal-card">
        <header className="heading-block">
          <p className="kicker">Goal Manager</p>
          <h1>Plan it. Track it. Finish it.</h1>
          <p className="subtitle">
            Add your goals, mark progress, and remove completed or outdated
            tasks.
          </p>
          <div className="stats-strip" aria-live="polite">
            <span>Total: {goals.length}</span>
            <span>Done: {completedCount}</span>
            <span>Pending: {goals.length - completedCount}</span>
          </div>
        </header>

        <GoalInput onAddGoal={addGoal} />

        <div className="list-region">
          <h2>Your Goals</h2>
          {isLoading ? (
            <p className="status-text">Fetching your goals...</p>
          ) : (
            <GoalList
              goals={goals}
              onMarkDone={toggleGoalDone}
              onDeleteGoal={deleteGoal}
            />
          )}
        </div>
      </section>
    </main>
  )
}

export default App

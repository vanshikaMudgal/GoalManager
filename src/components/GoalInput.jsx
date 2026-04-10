import { useState } from 'react'

function GoalInput({ onAddGoal }) {
  const [goalText, setGoalText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleanedGoalText = goalText.trim()

    if (!cleanedGoalText) {
      return
    }

    onAddGoal(cleanedGoalText)
    setGoalText('')
  }

  return (
    <form className="goal-form" onSubmit={handleSubmit}>
      <label htmlFor="goal-input">Add a new goal</label>
      <div className="input-row">
        <input
          id="goal-input"
          type="text"
          placeholder="Example: Finish React assignment"
          value={goalText}
          onChange={(event) => setGoalText(event.target.value)}
        />
        <button type="submit">Add</button>
      </div>
    </form>
  )
}

export default GoalInput
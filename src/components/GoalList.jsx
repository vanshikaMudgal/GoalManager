import GoalItem from './GoalItem'

function GoalList({ goals, onMarkDone, onDeleteGoal }) {
  if (goals.length === 0) {
    return <p className="status-text">No goals yet. Add one to get started.</p>
  }

  return (
    <ul className="goal-list">
      {goals.map((goal) => (
        <GoalItem
          key={goal.id}
          goal={goal}
          onMarkDone={onMarkDone}
          onDeleteGoal={onDeleteGoal}
        />
      ))}
    </ul>
  )
}

export default GoalList
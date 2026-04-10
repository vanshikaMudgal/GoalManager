function GoalItem({ goal, onMarkDone, onDeleteGoal }) {
  return (
    <li className={`goal-item ${goal.done ? 'done' : ''}`}>
      <p>{goal.text}</p>
      <div className="goal-actions">
        <button
          type="button"
          className="done-btn"
          onClick={() => onMarkDone(goal.id)}
        >
          {goal.done ? 'Undo' : 'Mark as done'}
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDeleteGoal(goal.id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default GoalItem
import { formatTime } from '../formatTime.js'

export default function TimerView({
  method,
  secondsLeft,
  status,
  onStart,
  onPause,
  onReset,
}) {
  let primaryLabel = 'Старт'
  let onPrimaryClick = onStart

  if (status === 'running') {
    primaryLabel = 'Пауза'
    onPrimaryClick = onPause
  } else if (status === 'paused') {
    primaryLabel = 'Продовжити'
    onPrimaryClick = onStart
  } else if (status === 'done') {
    primaryLabel = 'Спочатку'
    onPrimaryClick = onReset
  }

  return (
    <article className="brew-timer" aria-labelledby={`${method.id}-title`}>
      <h3 id={`${method.id}-title`}>{method.name}</h3>
      <p>{method.recipe}</p>
      <p className="time" role="timer">
        {formatTime(secondsLeft)}
      </p>
      <p role="status">{status === 'done' ? 'Готово! Час пити каву.' : ''}</p>
      <div className="timer-controls">
        <button type="button" onClick={onPrimaryClick}>
          {primaryLabel}
        </button>
        {(status === 'running' || status === 'paused') && (
          <button type="button" onClick={onReset}>
            Скинути
          </button>
        )}
      </div>
    </article>
  )
}

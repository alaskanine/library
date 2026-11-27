// Єдиний компонент для станів «завантаження», «помилка» і «порожньо»
export default function StatusMessage({ type = 'empty', title, text, onRetry, children }) {
  return (
    <div className={`status status--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {title && <h2 className="status__title">{title}</h2>}
      {text && <p>{text}</p>}
      {children}
      {onRetry && <button type="button" className="btn" onClick={onRetry}>Спробувати ще раз</button>}
    </div>
  );
}

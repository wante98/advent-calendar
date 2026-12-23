export default function Toast({ message }) {
  return (
    <div id="toast" role="status" aria-live="polite" className={message.show ? 'show' : ''}>
      {message.title && <strong>{message.title}</strong>}
      {message.text}
    </div>
  );
}

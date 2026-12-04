export function Card({ children, className = '' }) {
  return (
    <div className={`bg-bg-surface border border-border-light rounded-lg p-6 ${className}`}>
      {children}
    </div>
  );
}

export default Card;

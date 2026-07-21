export default function BlobCard({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-blob shadow-soft bg-cream-100 p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
export default function BlobCard({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-blob shadow-soft bg-cream-100 p-4 sm:p-6 min-w-0 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

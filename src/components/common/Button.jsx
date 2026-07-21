export default function Button({
  children,
  variant = 'primary',
  disabled = false,
  className = '',
  ...props
}) {
  const base = 'inline-flex items-center justify-center px-5 py-2.5 rounded-full font-body font-semibold text-sm transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2';

  const variants = {
    primary:
      'bg-orange-500 text-white hover:bg-orange-700 active:bg-orange-700',
    secondary:
      'bg-cream-100 text-espresso-900 hover:bg-orange-500 hover:text-white',
  };

  const disabledStyles = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : 'hover:scale-[1.02]';

  return (
    <button
      type="button"
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${disabledStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
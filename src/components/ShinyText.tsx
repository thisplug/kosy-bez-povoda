type ShinyTextProps = {
  text: string
  className?: string
}

export function ShinyText({ text, className = '' }: ShinyTextProps) {
  return (
    <span
      className={`inline-block bg-gradient-to-r from-cream via-rose to-gold bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_3s_linear_infinite] ${className}`}
      style={{
        animation: 'shimmer 3s linear infinite',
      }}
    >
      {text}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
      `}</style>
    </span>
  )
}

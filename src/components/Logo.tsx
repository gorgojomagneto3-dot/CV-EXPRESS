const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <svg 
      viewBox="0 0 400 200" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <text x="200" y="90" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="90" fill="#1A237E">CV</text>
      <rect x="55" y="125" width="25" height="6" fill="#D32F2F" rx="3"/>
      <rect x="40" y="140" width="40" height="6" fill="#D32F2F" rx="3"/>
      <rect x="60" y="155" width="20" height="6" fill="#D32F2F" rx="3"/>
      <text x="220" y="155" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="bold" fontStyle="italic" fontSize="45" fill="#D32F2F">EXPRESS</text>
      <path d="M330 145 L360 135 L345 165 Z" fill="#D32F2F"/>
      <path d="M320 155 Q340 155 345 145" stroke="#D32F2F" strokeWidth="6" fill="none" strokeLinecap="round"/>
    </svg>
  );
};

export default Logo;

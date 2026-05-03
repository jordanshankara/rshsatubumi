const GRADIENTS = [
  "from-[#1a6b2f] to-[#52c273]",
  "from-[#2d9348] to-[#86efac]",
  "from-[#0d3d1a] to-[#2d9348]",
  "from-[#f97316] to-[#fbbf24]",
  "from-[#0891b2] to-[#22d3ee]",
  "from-[#7c3aed] to-[#a78bfa]",
];

interface AvatarProps {
  name: string;
  size?: number;
  className?: string;
}

export default function Avatar({ name, size = 48, className = "" }: AvatarProps) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const gradientIndex =
    name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % GRADIENTS.length;
  const gradient = GRADIENTS[gradientIndex];

  const fontSize = Math.round(size * 0.36);

  return (
    <div
      className={`rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize }}
    >
      <span className="font-bold text-white leading-none">{initials}</span>
    </div>
  );
}

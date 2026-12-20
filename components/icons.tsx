import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  CodeXml,
  Copy,
  Layers3,
  MapPin,
  Minus,
  Pause,
  Play,
  Plus,
  Settings2,
  UserRound,
  Mail,
  FileDown,
  PanelsTopLeft,
  Server,
  Database,
  BrainCircuit,
  Container,
  Terminal,
  type LucideProps,
} from "lucide-react";

const directions = {
  "up-right": ArrowUpRight,
  right: ArrowRight,
  down: ArrowDown,
  left: ArrowLeft,
};
const symbols = {
  asterisk: Asterisk,
  code: CodeXml,
  copy: Copy,
  layers: Layers3,
  location: MapPin,
  minus: Minus,
  pause: Pause,
  play: Play,
  plus: Plus,
  settings: Settings2,
  user: UserRound,
  mail: Mail,
  resume: FileDown,
  frontend: PanelsTopLeft,
  server: Server,
  database: Database,
  ai: BrainCircuit,
  containers: Container,
  terminal: Terminal,
};

// Keep small icons visibly bold instead of thinning as their size decreases.
const boldIcon = {
  strokeWidth: 2.5,
  nonScalingStroke: true,
  "aria-hidden": true,
} as const;

export function ArrowIcon({
  direction = "up-right",
  ...props
}: LucideProps & { direction?: keyof typeof directions }) {
  const Icon = directions[direction];
  return <Icon size={20} {...boldIcon} {...props} />;
}

export function UiIcon({
  name,
  ...props
}: Omit<LucideProps, "name"> & { name: keyof typeof symbols }) {
  const Icon = symbols[name];
  return <Icon size={18} {...boldIcon} {...props} />;
}

export function LayerIcon(props: Omit<LucideProps, "name">) {
  return <UiIcon name="layers" size={28} {...props} />;
}

export function CopyIcon() {
  return <UiIcon name="copy" size={18} />;
}

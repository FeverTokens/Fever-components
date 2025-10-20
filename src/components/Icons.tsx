/**
 * Heroicons for Fever Design System
 * Simple re-exports of Heroicons that work with Fever CSS classes
 * Usage: <Play className="w-5 h-5 icon-accent" />
 */

import React from 'react';
import * as HeroIconsSolid from '@heroicons/react/24/solid';
import * as HeroIconsOutline from '@heroicons/react/24/outline';

// Re-export Heroicons solid (default) - use these like the original Lucide icons
export {
  // Actions
  PlayIcon as Play,
  PauseIcon as Pause,
  ArrowDownTrayIcon as Download,
  ArrowUpTrayIcon as Upload,
  Cog6ToothIcon as Settings,
  PencilIcon as Edit,
  TrashIcon as Trash2,
  PlusIcon as Plus,
  MinusIcon as Minus,
  MagnifyingGlassIcon as Search,
  FunnelIcon as Filter,
  CheckIcon as Check,
  XMarkIcon as X,

  // Navigation
  HomeIcon as Home,
  ArrowLeftIcon as ArrowLeft,
  ArrowRightIcon as ArrowRight,
  ArrowUpIcon as ArrowUp,
  ArrowDownIcon as ArrowDown,
  ChevronRightIcon as ChevronRight,
  ChevronDownIcon as ChevronDown,
  ChevronLeftIcon as ChevronLeft,
  ChevronUpIcon as ChevronUp,
  Bars3Icon as Menu,
  EllipsisHorizontalIcon as MoreHorizontal,
  GlobeAltIcon as Globe,
  CalendarIcon as Calendar,
  BellIcon as Bell,

  // Status & Feedback
  CheckCircleIcon as CheckCircle,
  ExclamationTriangleIcon as AlertTriangle,
  ExclamationCircleIcon as AlertCircle,
  InformationCircleIcon as Info,
  HeartIcon as Heart,
  StarIcon as Star,
  ShareIcon as Share2,
  EyeIcon as Eye,
  EyeSlashIcon as EyeOff,
  LockClosedIcon as Lock,
  LockOpenIcon as Unlock,
  ShieldCheckIcon as Shield,
  BoltIcon as Zap,

  // Content & Media
  DocumentTextIcon as FileText,
  FolderIcon as Folder,
  FolderOpenIcon as FolderOpen,
  PhotoIcon as Image,
  VideoCameraIcon as Video,
  CodeBracketIcon as Code,
  ShoppingCartIcon as ShoppingCart,

  // Communication
  EnvelopeIcon as Mail,
  PhoneIcon as Phone,
  UserIcon as User,
  UsersIcon as Users,
  UserPlusIcon as UserPlus,
  PaperAirplaneIcon as Send,
  ArrowUturnLeftIcon as CornerUpLeft,
  AtSymbolIcon as AtSign,
  HashtagIcon as Hash,
  FaceSmileIcon as Smile,

  // Business & Analytics
  ArrowTrendingUpIcon as TrendingUp,
  MegaphoneIcon as Megaphone,
  ServerIcon as Server,
  WifiIcon as Wifi,
  CircleStackIcon as Database,
  CloudIcon as Cloud,
  ChartBarIcon as BarChart,
  ClipboardDocumentIcon as Copy,
  ArrowTopRightOnSquareIcon as ExternalLink,
  ArrowPathIcon as Loader2,
  ArrowPathIcon as RefreshCw,
  CubeIcon as Package,
  ClockIcon as Clock,
  CommandLineIcon as Terminal,
  DocumentIcon as FileCode,
  GlobeAltIcon as Network,
  ArrowsRightLeftIcon as GitBranch,
} from '@heroicons/react/24/solid';

// Also export outline versions with Outline suffix
export {
  PlayIcon as PlayOutline,
  ArrowDownTrayIcon as DownloadOutline,
  ArrowUpTrayIcon as UploadOutline,
  Cog6ToothIcon as SettingsOutline,
  PencilIcon as EditOutline,
  TrashIcon as Trash2Outline,
  PlusIcon as PlusOutline,
  MinusIcon as MinusOutline,
  MagnifyingGlassIcon as SearchOutline,
  FunnelIcon as FilterOutline,
  CheckIcon as CheckOutline,
  XMarkIcon as XOutline,
  HomeIcon as HomeOutline,
  ArrowLeftIcon as ArrowLeftOutline,
  ArrowRightIcon as ArrowRightOutline,
  ArrowUpIcon as ArrowUpOutline,
  ArrowDownIcon as ArrowDownOutline,
  ChevronRightIcon as ChevronRightOutline,
  ChevronDownIcon as ChevronDownOutline,
  CheckCircleIcon as CheckCircleOutline,
  ExclamationTriangleIcon as AlertTriangleOutline,
  HeartIcon as HeartOutline,
  StarIcon as StarOutline,
  EyeIcon as EyeOutline,
  UserIcon as UserOutline,
} from '@heroicons/react/24/outline';

// FeverIcons object for backward compatibility with testing page
export const FeverIcons = {
  // Actions
  play: HeroIconsSolid.PlayIcon,
  download: HeroIconsSolid.ArrowDownTrayIcon,
  upload: HeroIconsSolid.ArrowUpTrayIcon,
  settings: HeroIconsSolid.Cog6ToothIcon,
  edit: HeroIconsSolid.PencilIcon,
  trash: HeroIconsSolid.TrashIcon,
  plus: HeroIconsSolid.PlusIcon,
  minus: HeroIconsSolid.MinusIcon,
  search: HeroIconsSolid.MagnifyingGlassIcon,
  filter: HeroIconsSolid.FunnelIcon,
  check: HeroIconsSolid.CheckIcon,
  close: HeroIconsSolid.XMarkIcon,
  x: HeroIconsSolid.XMarkIcon,

  // Navigation
  home: HeroIconsSolid.HomeIcon,
  arrowLeft: HeroIconsSolid.ArrowLeftIcon,
  arrowRight: HeroIconsSolid.ArrowRightIcon,
  arrowUp: HeroIconsSolid.ArrowUpIcon,
  arrowDown: HeroIconsSolid.ArrowDownIcon,
  chevronRight: HeroIconsSolid.ChevronRightIcon,
  chevronDown: HeroIconsSolid.ChevronDownIcon,
  chevronLeft: HeroIconsSolid.ChevronLeftIcon,
  chevronUp: HeroIconsSolid.ChevronUpIcon,
  menu: HeroIconsSolid.Bars3Icon,
  moreHorizontal: HeroIconsSolid.EllipsisHorizontalIcon,
  globe: HeroIconsSolid.GlobeAltIcon,
  calendar: HeroIconsSolid.CalendarIcon,
  bell: HeroIconsSolid.BellIcon,

  // Status & Feedback
  checkCircle: HeroIconsSolid.CheckCircleIcon,
  warning: HeroIconsSolid.ExclamationTriangleIcon,
  alertTriangle: HeroIconsSolid.ExclamationTriangleIcon,
  alertCircle: HeroIconsSolid.ExclamationCircleIcon,
  info: HeroIconsSolid.InformationCircleIcon,
  heart: HeroIconsSolid.HeartIcon,
  star: HeroIconsSolid.StarIcon,
  share: HeroIconsSolid.ShareIcon,
  eye: HeroIconsSolid.EyeIcon,
  eyeOff: HeroIconsSolid.EyeSlashIcon,
  lock: HeroIconsSolid.LockClosedIcon,
  unlock: HeroIconsSolid.LockOpenIcon,
  shield: HeroIconsSolid.ShieldCheckIcon,
  zap: HeroIconsSolid.BoltIcon,

  // Content & Media
  fileText: HeroIconsSolid.DocumentTextIcon,
  file: HeroIconsSolid.DocumentTextIcon,
  folder: HeroIconsSolid.FolderIcon,
  folderOpen: HeroIconsSolid.FolderOpenIcon,
  image: HeroIconsSolid.PhotoIcon,
  video: HeroIconsSolid.VideoCameraIcon,
  code: HeroIconsSolid.CodeBracketIcon,
  shoppingCart: HeroIconsSolid.ShoppingCartIcon,

  // Communication
  mail: HeroIconsSolid.EnvelopeIcon,
  phone: HeroIconsSolid.PhoneIcon,
  user: HeroIconsSolid.UserIcon,
  users: HeroIconsSolid.UsersIcon,
  userPlus: HeroIconsSolid.UserPlusIcon,
  send: HeroIconsSolid.PaperAirplaneIcon,
  cornerUpLeft: HeroIconsSolid.ArrowUturnLeftIcon,
  atSign: HeroIconsSolid.AtSymbolIcon,
  hash: HeroIconsSolid.HashtagIcon,
  smile: HeroIconsSolid.FaceSmileIcon,

  // Business & Analytics
  trendingUp: HeroIconsSolid.ArrowTrendingUpIcon,
  megaphone: HeroIconsSolid.MegaphoneIcon,
  server: HeroIconsSolid.ServerIcon,
  wifi: HeroIconsSolid.WifiIcon,
  database: HeroIconsSolid.CircleStackIcon,
  cloud: HeroIconsSolid.CloudIcon,
  barChart: HeroIconsSolid.ChartBarIcon,
  copy: HeroIconsSolid.ClipboardDocumentIcon,
  externalLink: HeroIconsSolid.ArrowTopRightOnSquareIcon,
  loader: HeroIconsSolid.ArrowPathIcon,
  package: HeroIconsSolid.CubeIcon,

  // Aliases for backward compatibility
  at: HeroIconsSolid.AtSymbolIcon, // Alias for atSign
  bolt: HeroIconsSolid.BoltIcon, // Alias for zap
  reply: HeroIconsSolid.ArrowUturnLeftIcon, // Alias for cornerUpLeft
  hashtag: HeroIconsSolid.HashtagIcon, // Alias for hash
};

// Icon wrapper component for backward compatibility
type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
type IconColor = 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'accent' | 'hover' | 'inverse';

interface IconProps {
  icon: React.ComponentType<{ className?: string }>;
  size?: IconSize;
  color?: IconColor;
  interactive?: boolean;
  className?: string;
}

const sizeClasses: Record<IconSize, string> = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
  xl: 'w-6 h-6',
  '2xl': 'w-8 h-8',
};

const colorClasses: Record<IconColor, string> = {
  default: 'text-default',
  secondary: 'text-secondary',
  success: 'icon-success',
  warning: 'icon-warning',
  error: 'icon-error',
  accent: 'icon-accent',
  hover: 'text-hover',
  inverse: 'text-inverse',
};

export const Icon: React.FC<IconProps> = ({
  icon: IconComponent,
  size = 'md',
  color = 'default',
  interactive = false,
  className = '',
}) => {
  const classes = [
    sizeClasses[size],
    colorClasses[color],
    interactive && 'icon-interactive',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <IconComponent className={classes} />;
};

/**
 * Usage Examples:
 *
 * // Direct import and use (recommended for tree-shaking)
 * import { Play, Heart, Settings } from 'fever-components';
 * <Play className="w-5 h-5 icon-accent" />
 *
 * // With Fever CSS classes
 * <Heart className="w-6 h-6 icon-error" />
 * <Settings className="w-4 h-4 icon-secondary icon-interactive" />
 *
 * // Outline variants
 * import { PlayOutline, HeartOutline } from 'fever-components';
 * <PlayOutline className="w-5 h-5" />
 */
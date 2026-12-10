import React from 'react';
import {
  CloudRain,
  Sun,
  Flame,
  Droplets,
  Waves,
  ShieldAlert,
  Building,
  Users,
  HeartPulse,
  Wheat,
  Anchor,
  Home,
  UserCheck,
  Milk,
  Bike,
  TreePine,
  Compass,
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Info,
  CheckCircle2,
  FileText,
  Sliders,
  ChevronDown,
  ChevronUp,
  Layers,
  MapPin,
  ExternalLink,
  Printer,
  X,
  Sparkles,
  BarChart3,
  Scale,
  RefreshCw,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Eye,
  Wind,
  Calendar,
  Cloud,
  Download,
  Upload,
  Menu,
  BookOpen,
  ArrowDown,
  Activity,
  Award,
  Globe,
  SlidersHorizontal,
  ChevronRight,
  Share2,
} from 'lucide-react';

export {
  CloudRain,
  Sun,
  Flame,
  Droplets,
  Waves,
  ShieldAlert,
  Building,
  Users,
  HeartPulse,
  Wheat,
  Anchor,
  Home,
  UserCheck,
  Milk,
  Bike,
  TreePine,
  Compass,
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Info,
  CheckCircle2,
  FileText,
  Sliders,
  ChevronDown,
  ChevronUp,
  Layers,
  MapPin,
  ExternalLink,
  Printer,
  X,
  Sparkles,
  BarChart3,
  Scale,
  RefreshCw,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Eye,
  Wind,
  Calendar,
  Cloud,
  Download,
  Upload,
  Menu,
  BookOpen,
  ArrowDown,
  Activity,
  Award,
  Globe,
  SlidersHorizontal,
  ChevronRight,
  Share2,
};

export function getHazardIcon(type: string) {
  switch (type) {
    case 'Groundwater Salinity':
      return <Waves className="w-4 h-4 text-sky-600" />;
    case 'Drought & Heat':
      return <Flame className="w-4 h-4 text-amber-600" />;
    case 'Coastal Surge & Rain':
      return <CloudRain className="w-4 h-4 text-blue-600" />;
    case 'Water Stress & Heat':
    default:
      return <Droplets className="w-4 h-4 text-emerald-700" />;
  }
}

export function getGroupIcon(iconName: string) {
  switch (iconName) {
    case 'Wheat':
      return <Wheat className="w-4 h-4 text-amber-700" />;
    case 'Anchor':
      return <Anchor className="w-4 h-4 text-sky-700" />;
    case 'Home':
      return <Home className="w-4 h-4 text-rose-700" />;
    case 'UserCheck':
      return <UserCheck className="w-4 h-4 text-purple-700" />;
    case 'Sun':
      return <Sun className="w-4 h-4 text-amber-600" />;
    case 'Milk':
      return <Milk className="w-4 h-4 text-emerald-700" />;
    case 'Bike':
      return <Bike className="w-4 h-4 text-blue-700" />;
    case 'Users':
      return <Users className="w-4 h-4 text-indigo-700" />;
    case 'TreePine':
      return <TreePine className="w-4 h-4 text-emerald-800" />;
    case 'Flame':
      return <Flame className="w-4 h-4 text-orange-700" />;
    case 'Compass':
    default:
      return <Compass className="w-4 h-4 text-[#2D6A4F]" />;
  }
}

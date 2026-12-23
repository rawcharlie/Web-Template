"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Bookmark,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Copy,
  CreditCard,
  Download,
  Edit,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  Globe,
  Heart,
  Home,
  Info,
  Layers,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Moon,
  Palette,
  Phone,
  Plus,
  Search,
  Send,
  Settings,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Upload,
  User,
  UserPlus,
  Utensils,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SearchBar } from "@/components/showcase/search-bar";
import { cn } from "@/lib/utils";

type IconCategory =
  | "all"
  | "actions"
  | "communication"
  | "navigation"
  | "commerce"
  | "status";

interface IconEntry {
  name: string;
  category: Exclude<IconCategory, "all">;
  keywords: string[];
  Icon: LucideIcon;
}

const ICON_CATALOG: IconEntry[] = [
  { name: "Plus", category: "actions", keywords: ["add", "create", "new"], Icon: Plus },
  { name: "Minus", category: "actions", keywords: ["remove", "subtract"], Icon: Minus },
  { name: "Check", category: "actions", keywords: ["done", "confirm", "tick"], Icon: Check },
  { name: "X", category: "actions", keywords: ["close", "cancel", "dismiss"], Icon: X },
  { name: "Edit", category: "actions", keywords: ["pencil", "update", "rename"], Icon: Edit },
  { name: "Trash2", category: "actions", keywords: ["delete", "remove"], Icon: Trash2 },
  { name: "Copy", category: "actions", keywords: ["duplicate", "clipboard"], Icon: Copy },
  { name: "Download", category: "actions", keywords: ["save", "export", "zip"], Icon: Download },
  { name: "Upload", category: "actions", keywords: ["import", "file"], Icon: Upload },
  { name: "Search", category: "actions", keywords: ["find", "lookup"], Icon: Search },
  { name: "Filter", category: "actions", keywords: ["sort", "funnel"], Icon: Filter },
  { name: "Share2", category: "actions", keywords: ["social", "link"], Icon: Share2 },
  { name: "Send", category: "actions", keywords: ["submit", "paper-plane"], Icon: Send },
  { name: "Bookmark", category: "actions", keywords: ["save", "favorite"], Icon: Bookmark },
  { name: "Heart", category: "actions", keywords: ["like", "favorite"], Icon: Heart },
  { name: "Eye", category: "actions", keywords: ["view", "preview", "password"], Icon: Eye },

  { name: "MessageCircle", category: "communication", keywords: ["whatsapp", "chat", "support"], Icon: MessageCircle },
  { name: "Phone", category: "communication", keywords: ["call", "contact", "mobile"], Icon: Phone },
  { name: "Mail", category: "communication", keywords: ["email", "inbox", "newsletter"], Icon: Mail },
  { name: "Bell", category: "communication", keywords: ["alert", "notification"], Icon: Bell },
  { name: "Calendar", category: "communication", keywords: ["booking", "appointment", "date"], Icon: Calendar },
  { name: "Clock", category: "communication", keywords: ["hours", "time", "schedule"], Icon: Clock },
  { name: "MapPin", category: "communication", keywords: ["location", "address", "directions"], Icon: MapPin },
  { name: "Globe", category: "communication", keywords: ["web", "language", "domain"], Icon: Globe },

  { name: "Home", category: "navigation", keywords: ["dashboard", "start"], Icon: Home },
  { name: "Menu", category: "navigation", keywords: ["hamburger", "drawer"], Icon: Menu },
  { name: "ArrowRight", category: "navigation", keywords: ["next", "continue"], Icon: ArrowRight },
  { name: "ArrowLeft", category: "navigation", keywords: ["back", "previous"], Icon: ArrowLeft },
  { name: "ChevronRight", category: "navigation", keywords: ["breadcrumb", "next"], Icon: ChevronRight },
  { name: "ChevronDown", category: "navigation", keywords: ["dropdown", "select"], Icon: ChevronDown },
  { name: "ExternalLink", category: "navigation", keywords: ["new tab", "outbound"], Icon: ExternalLink },
  { name: "Compass", category: "navigation", keywords: ["explore", "discover"], Icon: Compass },

  { name: "ShoppingBag", category: "commerce", keywords: ["cart", "store", "order"], Icon: ShoppingBag },
  { name: "ShoppingCart", category: "commerce", keywords: ["checkout", "ecommerce"], Icon: ShoppingCart },
  { name: "CreditCard", category: "commerce", keywords: ["payment", "billing", "pricing"], Icon: CreditCard },
  { name: "Utensils", category: "commerce", keywords: ["restaurant", "food", "menu"], Icon: Utensils },
  { name: "Star", category: "commerce", keywords: ["rating", "review", "featured"], Icon: Star },
  { name: "Camera", category: "commerce", keywords: ["photo", "gallery", "media"], Icon: Camera },
  { name: "FileText", category: "commerce", keywords: ["docs", "invoice", "page"], Icon: FileText },
  { name: "Layers", category: "commerce", keywords: ["stack", "sections", "ui"], Icon: Layers },

  { name: "ShieldCheck", category: "status", keywords: ["security", "verified", "auth"], Icon: ShieldCheck },
  { name: "Lock", category: "status", keywords: ["password", "login", "private"], Icon: Lock },
  { name: "User", category: "status", keywords: ["profile", "account"], Icon: User },
  { name: "UserPlus", category: "status", keywords: ["signup", "register"], Icon: UserPlus },
  { name: "LogIn", category: "status", keywords: ["signin", "auth"], Icon: LogIn },
  { name: "LogOut", category: "status", keywords: ["signout", "exit"], Icon: LogOut },
  { name: "CheckCircle2", category: "status", keywords: ["success", "complete"], Icon: CheckCircle2 },
  { name: "AlertTriangle", category: "status", keywords: ["warning", "caution"], Icon: AlertTriangle },
  { name: "Info", category: "status", keywords: ["help", "tooltip"], Icon: Info },
  { name: "Settings", category: "status", keywords: ["gear", "preferences"], Icon: Settings },
  { name: "Palette", category: "status", keywords: ["theme", "color"], Icon: Palette },
  { name: "Code2", category: "status", keywords: ["source", "developer"], Icon: Code2 },
  { name: "Sparkles", category: "status", keywords: ["ai", "new", "magic"], Icon: Sparkles },
  { name: "Zap", category: "status", keywords: ["fast", "performance"], Icon: Zap },
  { name: "Sun", category: "status", keywords: ["light", "day"], Icon: Sun },
  { name: "Moon", category: "status", keywords: ["dark", "night"], Icon: Moon },
];

const CATEGORIES: Array<{ id: IconCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "actions", label: "Actions" },
  { id: "communication", label: "Contact" },
  { id: "navigation", label: "Navigation" },
  { id: "commerce", label: "Shop & Food" },
  { id: "status", label: "Auth & Status" },
];

export function IconGallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<IconCategory>("all");
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [manualCopy, setManualCopy] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const normalized = query.trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);
  const filtered = ICON_CATALOG.filter((entry) => {
    if (category !== "all" && entry.category !== category) return false;
    if (tokens.length === 0) return true;
    const haystack = `${entry.name} ${entry.keywords.join(" ")}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });

  const handleCopyIcon = async (name: string) => {
    const snippet = `<${name} className="h-4 w-4" aria-hidden="true" />`;
    try {
      await navigator.clipboard.writeText(snippet);
      setManualCopy("");
      setCopiedName(name);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedName(null), 1800);
    } catch {
      setCopiedName(null);
      setManualCopy(snippet);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search icons"
          ariaLabel="Search icons"
        />
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter icons">
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={cn(
                "rounded-full border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                category === item.id
                  ? "border-primary bg-primary-muted text-primary"
                  : "border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div role="status" className={manualCopy ? "text-sm text-muted-foreground" : "sr-only"}>
        {manualCopy ? (
          <>Copy manually <code className="select-all break-all">{manualCopy}</code></>
        ) : copiedName ? (
          <span className="sr-only">Copied {copiedName}</span>
        ) : null}
      </div>
      {filtered.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          No matching icons. Try another keyword or category.
        </p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,7rem),1fr))] gap-1">
          {filtered.map(({ name, Icon }) => {
            const isCopied = copiedName === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => handleCopyIcon(name)}
                title={`Click to copy <${name} />`}
                className="group flex flex-col items-center gap-2 rounded-lg px-2 py-4 text-center transition-colors hover:bg-primary-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isCopied ? (
                  <Check className="h-5 w-5 text-success" aria-hidden="true" />
                ) : (
                  <Icon
                    className="h-5 w-5 text-foreground transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  />
                )}
                <span className="w-full break-words text-xs text-muted-foreground">
                  {isCopied ? "Copied" : name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

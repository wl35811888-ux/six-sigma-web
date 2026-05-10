import Link from "next/link";
import { BookOpenCheck, ClipboardList, Gauge, LayoutDashboard, LibraryBig, Settings } from "lucide-react";

const navItems = [
  { href: "/outline", label: "大纲", icon: LibraryBig },
  { href: "/practice", label: "练习", icon: BookOpenCheck },
  { href: "/exam", label: "模考", icon: ClipboardList },
  { href: "/mistakes", label: "错题本", icon: Gauge },
  { href: "/dashboard", label: "仪表盘", icon: LayoutDashboard },
  { href: "/admin/questions", label: "后台", icon: Settings }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-[76px] max-w-7xl flex-col gap-3 px-5 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-sm font-semibold text-white">GB</div>
          <div>
            <div className="font-semibold text-slate-950">CAQ 绿带学习平台</div>
            <div className="text-xs text-slate-500">Six Sigma Green Belt Exam Prep</div>
          </div>
        </Link>
        <nav className="flex gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

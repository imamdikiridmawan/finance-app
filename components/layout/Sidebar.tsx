"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CreditCard, Settings, User, ChevronDown, ChevronRight, Landmark, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SidebarLink {
  title: string;
  href: string;
  icon: any;
  children?: SidebarLink[];
}

const sidebarLinks: SidebarLink[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Transactions",
    href: "/transactions",
    icon: CreditCard,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    children: [
      {
        title: "Profile",
        href: "/settings/profile",
        icon: User,
      },
      {
        title: "Bank Account",
        href: "/settings/rekening",
        icon: Landmark,
      },
      {
        title: "PIN / Password",
        href: "/settings/security",
        icon: Lock,
      },
    ],
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  useEffect(() => {
    sidebarLinks.forEach((link) => {
      if (link.children) {
        const hasActiveChild = link.children.some(
          (child) => pathname === child.href
        );
        if (hasActiveChild) {
          setExpandedItems((prev) => 
            prev.includes(link.title) ? prev : [...prev, link.title]
          );
        }
      }
    });
  }, [pathname]);

  const toggleExpand = (title: string, e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if it's a parent item with children that we want to toggle instead
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-gray-950 border-r shadow-sm transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <nav className="flex flex-col gap-2 p-4 h-full overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.children && link.children.some(child => pathname === child.href));
            const isExpanded = expandedItems.includes(link.title);
            const hasChildren = link.children && link.children.length > 0;

            return (
              <div key={link.href} className="flex flex-col gap-1">
                {hasChildren ? (
                   <button
                    onClick={(e) => toggleExpand(link.title, e)}
                    className={cn(
                      "flex items-center justify-between w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800",
                      isActive
                        ? "text-gray-900 dark:text-gray-50" // Highlighting parent if child is active might be good, but usually we just expand. Let's keep it subtle or active.
                        : "text-gray-500 dark:text-gray-400"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {link.title}
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => onClose()}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800",
                      isActive
                        ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50"
                        : "text-gray-500 dark:text-gray-400"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {link.title}
                  </Link>
                )}

                {hasChildren && isExpanded && (
                  <div className="ml-9 flex flex-col gap-1 border-l pl-2">
                    {link.children?.map((child) => {
                       const ChildIcon = child.icon;
                       const isChildActive = pathname === child.href;
                       return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => onClose()}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800",
                            isChildActive
                              ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50"
                              : "text-gray-500 dark:text-gray-400"
                          )}
                        >
                          <ChildIcon className="h-4 w-4" />
                          {child.title}
                        </Link>
                       )
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

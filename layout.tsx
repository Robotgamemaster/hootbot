"use client"

import type React from "react"

import { useState, Suspense } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Award,
  Search,
  User,
  Settings,
  LogOut,
  Menu,
  Bell,
  Shield,
  FileText,
  PlusCircle,
  Globe,
  Music,
} from "lucide-react"
import { MobileSidebar } from "@/components/mobile-sidebar"
import { useLanguage } from "@/contexts/language-context"
import { useUser } from "@/contexts/user-context"
import { useMusicPlayer } from "@/components/music-provider"
import { NotificationCenter } from "@/components/notification-center"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { LanguageSwitcher } from "@/components/language-switcher"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { t } = useLanguage()
  const { user } = useUser()
  const { togglePlayer } = useMusicPlayer()
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isLanguageSwitcherOpen, setIsLanguageSwitcherOpen] = useState(false)

  const navItems = [
    { href: "/dashboard", label: "dashboard", icon: <LayoutDashboard className="h-5 w-5" /> },
    { href: "/dashboard/learning-plan", label: "learning_plan", icon: <BookOpen className="h-5 w-5" /> },
    { href: "/dashboard/calendar", label: "calendar", icon: <Calendar className="h-5 w-5" /> },
    { href: "/dashboard/achievements", label: "achievements", icon: <Award className="h-5 w-5" /> },
    { href: "/dashboard/achievements/police-ranks", label: "Police Ranks", icon: <Shield className="h-5 w-5" /> },
    { href: "/dashboard/search", label: "search", icon: <Search className="h-5 w-5" /> },
    { href: "/dashboard/quizzes", label: "quizzes", icon: <FileText className="h-5 w-5" /> },
    { href: "/dashboard/quiz-generator", label: "Quiz Generator", icon: <PlusCircle className="h-5 w-5" /> },
  ]

  const accountItems = [
    { href: "/dashboard/profile", label: "profile", icon: <User className="h-5 w-5" /> },
    { href: "/dashboard/settings", label: "settings", icon: <Settings className="h-5 w-5" /> },
    { href: "/dashboard/settings/language", label: "Language Settings", icon: <Globe className="h-5 w-5" /> },
    { href: "/logout", label: "logout", icon: <LogOut className="h-5 w-5" /> },
  ]

  const isActive = (path: string) => {
    return pathname === path
  }

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-zinc-900 text-white">
      <div className="p-4 border-b border-zinc-800 flex items-center gap-2">
        <BookOpen className="h-6 w-6 text-purple-500" />
        <span className="text-xl font-bold">HootBot AI</span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start ${
                  isActive(item.href) ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                {item.icon}
                <span className="ml-3">{t(item.label)}</span>
              </Button>
            </Link>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t border-zinc-800">
        <div className="flex items-center gap-3 mb-4">
          <Avatar>
            <AvatarImage src="/placeholder-user.jpg" />
            <AvatarFallback className="bg-zinc-700">
              {user?.name
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-white">{user?.name || "User"}</p>
            <p className="text-xs text-zinc-400">{user?.email || "user@example.com"}</p>
          </div>
        </div>
        <nav className="space-y-1">
          {accountItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start ${
                  isActive(item.href) ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                {item.icon}
                <span className="ml-3">{t(item.label)}</span>
              </Button>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-black text-white">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">{renderSidebarContent()}</div>

      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)}>
        {renderSidebarContent()}
      </MobileSidebar>

      {/* Main Content */}
      <div className="md:ml-64 flex flex-col flex-1 overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-zinc-900 border-b border-zinc-800 h-16 flex items-center px-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-zinc-400 hover:text-white"
            onClick={() => setIsMobileSidebarOpen(true)}
            aria-label={t("Toggle menu")}
          >
            <Menu className="h-6 w-6" />
          </Button>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-zinc-400 hover:text-white"
              onClick={togglePlayer}
              aria-label={t("Toggle music player")}
            >
              <Music className="h-5 w-5" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
                  <Globe className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[340px] sm:w-[400px] bg-zinc-900 border-zinc-800 p-0">
                <LanguageSwitcher variant="modal" onClose={() => setIsLanguageSwitcherOpen(false)} />
              </SheetContent>
            </Sheet>
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="text-zinc-400 hover:text-white"
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                aria-label={t("Toggle notifications")}
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-purple-500"></span>
              </Button>
              {isNotificationsOpen && <NotificationCenter onClose={() => setIsNotificationsOpen(false)} />}
            </div>
            <Avatar className="h-8 w-8">
              <AvatarImage src="/placeholder-user.jpg" />
              <AvatarFallback className="bg-zinc-700">
                {user?.name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
              </div>
            }
          >
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  )
}

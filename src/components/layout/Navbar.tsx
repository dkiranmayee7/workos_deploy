"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  IconCode,
  IconUser,
  IconBriefcase,
  IconLogout,
  IconLayoutDashboard,
  IconSettings,
  IconMenu2,
  IconX,
  IconBrain,
  IconBrandGithub,
  IconBuilding,
  IconUsers,
  IconPlus,
  IconChartBar,
} from "@tabler/icons-react";
import { useState } from "react";

interface NavbarProps {
  user?: {
    username: string;
    role: string;
  } | null;
}

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const isCompany = user?.role === "COMPANY";

  // Different nav items for students vs companies
  const studentNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: IconLayoutDashboard },
    { href: "/problems", label: "Problems", icon: IconCode },
    { href: "/assessment", label: "Assessment", icon: IconBrain },
    { href: "/github", label: "GitHub", icon: IconBrandGithub },
    { href: "/jobs", label: "Jobs", icon: IconBriefcase },
    { href: `/profile/${user?.username}`, label: "Profile", icon: IconUser },
    { href: "/settings", label: "Settings", icon: IconSettings },
  ];

  const companyNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: IconLayoutDashboard },
    { href: "/jobs/manage", label: "My Jobs", icon: IconBriefcase },
    { href: "/jobs/new", label: "Post Job", icon: IconPlus },
    { href: "/applications", label: "Applications", icon: IconUsers },
    { href: `/profile/${user?.username}`, label: "Profile", icon: IconBuilding },
    { href: "/settings", label: "Settings", icon: IconSettings },
  ];

  const navItems = user ? (isCompany ? companyNavItems : studentNavItems) : [];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-xl"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-3"
            >
              <div className="h-9 w-9 bg-[#800020] rounded-lg flex items-center justify-center">
                <IconCode className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-[#800020]">
                workos
              </span>
              {isCompany && (
                <span className="text-xs px-2 py-0.5 bg-[#800020]/10 text-[#800020] rounded-full font-medium">
                  Business
                </span>
              )}
            </motion.div>
          </Link>

          {/* Desktop Navigation Items */}
          {user && (
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link key={item.href} href={item.href}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative px-4 py-2 rounded-lg transition-all ${
                        isActive
                          ? "bg-[#800020] text-white"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Icon className="h-4 w-4" />
                        <span className="text-sm font-medium">
                          {item.label}
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                {/* User Info - Desktop */}
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-sm font-medium text-gray-900">
                    {user.username}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">
                    {user.role === "COMPANY" ? "Company" : "Student"}
                  </span>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  <IconLogout className="h-4 w-4" />
                  {isLoggingOut ? "..." : "Logout"}
                </button>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                >
                  {isMobileMenuOpen ? (
                    <IconX className="h-5 w-5" />
                  ) : (
                    <IconMenu2 className="h-5 w-5" />
                  )}
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login">
                  <button className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors">
                    Login
                  </button>
                </Link>
                <Link href="/signup">
                  <button className="px-4 py-2 rounded-lg text-sm font-medium bg-[#800020] text-white hover:bg-[#9a1a3a] transition-colors">
                    Sign Up
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {user && isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-gray-200"
          >
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? "bg-[#800020] text-white"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
              >
                <IconLogout className="h-5 w-5" />
                <span className="font-medium">
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}

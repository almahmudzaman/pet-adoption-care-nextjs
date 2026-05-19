'use client';

import Link from "next/link";
import { Heart, User, Menu, X, LogOut, Bell, PawPrint } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import toast from "react-hot-toast";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const router = useRouter();
  const pathname = usePathname();

  // Listen for token changes (important for immediate update after login)
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      setIsLoggedIn(!!token);
    };

    checkAuth();

    // Listen for storage changes (when login happens in another tab/component)
    window.addEventListener('storage', checkAuth);
    window.addEventListener('loginSuccess', checkAuth); // Custom event from login page

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('loginSuccess', checkAuth);
    };
  }, []);

  // Redirect if already logged in and trying to access login/register
  useEffect(() => {
    if (isLoggedIn && (pathname === '/login' || pathname === '/register')) {
      toast.success("You are already logged in!");
      router.push('/dashboard');
    }
  }, [isLoggedIn, pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setNotificationCount(0);
    toast.success("Logged out successfully");
    router.push('/login');
  };

  const handleBellClick = () => {
    if (notificationCount > 0) {
      toast.success(`${notificationCount} New Notification(s)`);
      setNotificationCount(0);
    } else {
      toast("No new notifications");
    }
  };

  return (
    <nav className="bg-base-100 shadow-md border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 text-2xl font-bold text-primary hover:opacity-90 transition">
            <PawPrint color="black" />
 PetAdopt
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-base font-medium">
            <Link href="/pets" className="hover:text-primary transition-colors">Find Pets</Link>
            <Link href="/vets" className="hover:text-primary transition-colors">Veterinarians</Link>
            <Link href="/resources" className="hover:text-primary transition-colors">Care Resources</Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">

            {/* Favorites */}
            {isLoggedIn && (
              <Link href="/favorites" className="btn btn-ghost btn-circle">
                <Heart className="w-5 h-5" />
              </Link>
            )}

            {/* Notification Bell */}
            {isLoggedIn && (
              <button onClick={handleBellClick} className="btn btn-ghost btn-circle relative">
                <Bell className="w-5 h-5" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                    {notificationCount}
                  </span>
                )}
              </button>
            )}

            {/* Auth Section */}
            {isLoggedIn ? (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar cursor-pointer">
                  <User className="w-6 h-6" />
                </label>
                <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[60] w-56 p-3 shadow-2xl border border-base-200 mt-3">
                  <li><Link href="/profile">👤 My Profile</Link></li>
                  <li><Link href="/dashboard">🏠 Dashboard</Link></li>
                  <li><Link href="/applications">📋 My Applications</Link></li>
                  <li><Link href="/favorites">❤️ Favorites</Link></li>
                  <li className="border-t my-1"></li>
                  <li>
                    <button onClick={handleLogout} className="text-error w-full text-left flex items-center gap-2">
                      <LogOut size={18} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="btn btn-ghost">Login</Link>
                <Link href="/register" className="btn btn-primary">Register</Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden btn btn-ghost"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden bg-base-100 border-t px-6 py-5 space-y-4 text-base">
          <Link href="/pets" className="block py-3" onClick={() => setIsMobileOpen(false)}>Find Pets</Link>
          <Link href="/vets" className="block py-3" onClick={() => setIsMobileOpen(false)}>Veterinarians</Link>
          <Link href="/resources" className="block py-3" onClick={() => setIsMobileOpen(false)}>Care Resources</Link>
        </div>
      )}
    </nav>
  );
}
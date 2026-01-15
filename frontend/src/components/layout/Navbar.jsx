import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Code2, Menu, X, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  // Helper to get initials
  const getInitials = (name) => {
    if (!name) return "U";
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-xl md:text-2xl text-primary"
        >
          <div className="bg-primary text-primary-foreground p-1 rounded-lg">
            <Code2 className="h-6 w-6" />
          </div>
          <span>DevInterview</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-12 text-sm font-medium">
          <Link to="/practice" className="transition-colors hover:text-primary">
            Practice
          </Link>
          <Link
            to="/questions"
            className="transition-colors hover:text-primary"
          >
            Questions
          </Link>
          <Link
            to="/analytics"
            className="transition-colors hover:text-primary"
          >
            Analytics
          </Link>
        </nav>

        {/* Auth Buttons / Profile */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src="" />
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <Button variant="ghost" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </div>
          ) : (
             <>
                <Link to="/login">
                    <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/register">
                    <Button>Register</Button>
                </Link>
             </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2" onClick={toggleMenu}>
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden border-b bg-background p-4 animate-in slide-in-from-top-5">
          <nav className="flex flex-col space-y-4">
            <Link
              to="/practice"
              className="text-sm font-medium hover:text-primary"
              onClick={toggleMenu}
            >
              Practice
            </Link>
            <Link
              to="/questions"
              className="text-sm font-medium hover:text-primary"
              onClick={toggleMenu}
            >
              Questions
            </Link>
            <Link
              to="/analytics"
              className="text-sm font-medium hover:text-primary"
              onClick={toggleMenu}
            >
              Analytics
            </Link>
            <div className="pt-4 flex flex-col gap-2">
                {user ? (
                    <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" /> Logout
                    </Button>
                ) : (
                    <>
                        <Link to="/login" onClick={toggleMenu}>
                             <Button variant="ghost" className="w-full justify-start">Login</Button>
                        </Link>
                        <Link to="/register" onClick={toggleMenu}>
                             <Button className="w-full justify-start">Register</Button>
                        </Link>
                    </>
                )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;

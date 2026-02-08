import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Search, Bell, User, Menu, ChevronDown, Info, HelpCircle, CreditCard, Gift, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTE_PATHS } from '@/lib/index';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: ROUTE_PATHS.HOME },
    { name: 'Séries', path: ROUTE_PATHS.SERIES },
    { name: 'Films', path: ROUTE_PATHS.MOVIES },
    { name: 'Nouveautés', path: ROUTE_PATHS.BROWSE },
    { name: 'Ma Liste', path: ROUTE_PATHS.MY_LIST },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/30 selection:text-primary">
      {/* Navigation Header */}
      <header
        ref={headerRef}
        className={`fixed top-0 z-50 w-full transition-colors duration-500 ease-in-out ${
          isScrolled ? 'bg-background shadow-md' : 'bg-gradient-to-b from-black/70 to-transparent'
        }`}
      >
        <div className="container mx-auto px-4 md:px-12 flex h-16 md:h-20 items-center justify-between">
          <div className="flex items-center gap-8 md:gap-12">
            {/* Logo */}
            <Link 
              to={ROUTE_PATHS.HOME} 
              className="text-primary font-black text-2xl md:text-3xl tracking-tighter hover:scale-105 transition-transform"
            >
              FLIXAPP
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm transition-colors hover:text-muted-foreground ${
                      isActive ? 'text-foreground font-semibold' : 'text-muted-foreground/80'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative flex items-center">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 240, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    placeholder="Titres, personnes, genres"
                    className="bg-black/50 border border-white/20 text-sm px-10 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary rounded-sm hidden md:block"
                    autoFocus
                  />
                )}
              </AnimatePresence>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors z-10"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>

            <button className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:block">
              <Bell className="h-5 w-5" />
            </button>

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 group focus:outline-none">
                  <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center overflow-hidden">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-transform group-data-[state=open]:rotate-180" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-black/95 border-white/10 text-white p-2">
                <DropdownMenuItem className="gap-2 cursor-pointer focus:bg-white/10">
                  <User className="h-4 w-4" /> Profil
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 cursor-pointer focus:bg-white/10">
                  <Info className="h-4 w-4" /> Centre d'aide
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 cursor-pointer focus:bg-white/10">
                  <CreditCard className="h-4 w-4" /> Compte
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem className="cursor-pointer text-center justify-center font-bold focus:bg-white/10">
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <button className="lg:hidden p-2">
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background border-r-border/50 w-[280px] p-0">
                <div className="flex flex-col h-full pt-16">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      className={({ isActive }) =>
                        `px-6 py-4 text-lg border-l-4 transition-all ${
                          isActive 
                            ? 'bg-primary/10 border-primary text-primary font-bold' 
                            : 'border-transparent text-muted-foreground'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-background pt-24 pb-12 border-t border-border/10">
        <div className="container mx-auto px-4 md:px-12">
          <div className="flex gap-6 mb-10">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Globe className="h-6 w-6" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Info className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="flex flex-col gap-3">
              <Link to="#" className="text-sm text-muted-foreground hover:underline">FAQ</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Relations Investisseurs</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Modes de lecture</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Mentions légales</Link>
            </div>
            <div className="flex flex-col gap-3">
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Centre d'aide</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Recrutement</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Conditions d'utilisation</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Nous contacter</Link>
            </div>
            <div className="flex flex-col gap-3">
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Compte</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Utiliser des cartes cadeaux</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Confidentialité</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Test de vitesse</Link>
            </div>
            <div className="flex flex-col gap-3">
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Presse</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Acheter des cartes cadeaux</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Préférences de cookies</Link>
              <Link to="#" className="text-sm text-muted-foreground hover:underline">Informations sur la société</Link>
            </div>
          </div>

          <div className="pt-8 border-t border-border/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <Button variant="outline" className="border-white/20 text-xs h-8">
                Code de service
              </Button>
            </div>
            <p className="text-xs text-muted-foreground/60 font-mono">
              © 2026 FLIXAPP Streaming Service. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

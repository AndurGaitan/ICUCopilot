import React from 'react';
import { Home, Calculator, Settings, Wrench, MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils/cn';
import { bottomNavItems } from '../lib/config/navigation';
export function BottomNav() {
  const location = useLocation();
  const icons = {
    home: Home,
    calculator: Calculator,
    wrench: Wrench,
    settings: Settings,
    'message-circle': MessageCircle
  };
  return <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden pb-safe">
      <div className="flex h-16 items-center justify-around">
        {bottomNavItems.map(item => {
        const Icon = icons[item.icon as keyof typeof icons];
        const isActive = location.pathname === item.route || item.route !== '/' && location.pathname.startsWith(item.route);
        return <Link key={item.id} to={item.route} className={cn('flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors active:scale-95 duration-200', isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary/80')}>
              <Icon className={cn('h-5 w-5 transition-all duration-300', isActive && 'scale-110')} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>;
      })}
      </div>
    </nav>;
}
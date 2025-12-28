import React, { useState, Component } from 'react';
import { Calculator, Activity, Heart, Brain, Droplets, Wind, MessageCircle, ChevronDown, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils/cn';

export function SideNav() {
  const location = useLocation();
  const [systemsExpanded, setSystemsExpanded] = useState(false);
  const systemItems = [{
    icon: Wind,
    label: 'Respiratorio',
    path: '/system/respiratory'
  }, {
    icon: Heart,
    label: 'Cardiovascular',
    path: '/system/cardiovascular'
  }, {
    icon: Brain,
    label: 'Neurológico',
    path: '/system/neurological'
  }, {
    icon: Droplets,
    label: 'Renal / Metabólico',
    path: '/system/renal'
  }, {
    icon: Activity,
    label: 'Sepsis',
    path: '/system/sepsis'
  }];
  const isSystemActive = systemItems.some(item => location.pathname === item.path);
  return <aside className="hidden md:flex h-screen w-64 flex-col border-r bg-muted/10 fixed left-0 top-0 pt-16">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* AI Assistant - Featured */}
        <div>
          <Link to="/chat" className={cn('flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200', location.pathname === '/chat' ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/25' : 'bg-gradient-to-r from-primary/10 to-blue-600/10 text-foreground hover:from-primary/20 hover:to-blue-600/20 border border-primary/20')}>
            <div className={cn('h-8 w-8 rounded-md flex items-center justify-center', location.pathname === '/chat' ? 'bg-white/20' : 'bg-primary/10')}>
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">AI Assistant</div>
              <div className={cn('text-xs', location.pathname === '/chat' ? 'text-white/80' : 'text-muted-foreground')}>
                Chat clínico
              </div>
            </div>
          </Link>
        </div>

        {/* Scores - Primary Action */}
        <div>
          <Link to="/scores" className={cn('flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200', location.pathname.startsWith('/scores') ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground')}>
            <Calculator className="h-5 w-5" />
            <div className="flex-1">
              <div className="font-semibold">Scores Clínicos</div>
              <div className="text-xs text-muted-foreground">
                9 scores disponibles
              </div>
            </div>
          </Link>
        </div>

        {/* Systems - Collapsible */}
        <div className="space-y-1">
          <button onClick={() => setSystemsExpanded(!systemsExpanded)} className={cn('w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors', isSystemActive || systemsExpanded ? 'text-foreground bg-accent/50' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground')}>
            <span className="text-xs uppercase tracking-wider font-semibold">
              Por Sistema
            </span>
            <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', systemsExpanded && 'rotate-180')} />
          </button>

          {/* Collapsible Systems List */}
          <div className={cn('space-y-1 overflow-hidden transition-all duration-200', systemsExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0')}>
            {systemItems.map(item => {
            const isActive = location.pathname === item.path;
            return <Link key={item.path} to={item.path} className={cn('flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ml-2', isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground')}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>;
          })}
          </div>
        </div>
      </div>
    </aside>;
}
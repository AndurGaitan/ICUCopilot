import React, { Component } from 'react';
import { BottomNav } from './BottomNav';
import { SideNav } from './SideNav';
import { ThemeToggle } from './ThemeToggle';
import { Link } from 'react-router-dom';
interface LayoutProps {
  children: ReactNode;
}
/**
 * Main Layout Component
 *
 * Provides the core structure for the entire application:
 * - Fixed TopBar with branding and theme toggle
 * - SideNav for desktop navigation (hidden on mobile)
 * - Main content area with responsive padding
 * - BottomNav for mobile navigation (hidden on desktop)
 *
 * Layout Breakpoints:
 * - Mobile: < 768px (md breakpoint)
 *   - BottomNav visible
 *   - SideNav hidden
 *   - Full-width content
 *
 * - Desktop: ≥ 768px
 *   - SideNav visible (fixed left, 256px width)
 *   - BottomNav hidden
 *   - Content offset by SideNav width (ml-64)
 *
 * @param children - Page content to render in main area
 */
export function Layout({
  children
}: LayoutProps) {
  return <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
    {/*
          TopBar - Fixed header with branding and theme toggle
          - z-50: Ensures it stays above all content
          - backdrop-blur: Creates frosted glass effect
          - bg-background/95: Semi-transparent background for blur effect
        */}
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-full items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-12 w-12 rounded-lg flex items-center justify-center">
              <img
                src="/ICUCopilot.png"  
                alt="ICU Copilot Logo"
                className="h-5 w-5 object-contain"
              />
            </div>
            <span className="font-semibold text-lg hidden sm:inline-block tracking-tight">
              ICU Copilot
            </span>
          </Link>
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />
      </div>
    </header>

    {/*
          Main Layout Container
          - pt-16: Offset for fixed TopBar
          - pb-16: Offset for BottomNav on mobile
          - md:pb-0: Remove bottom padding on desktop (no BottomNav)
        */}
    <div className="flex pt-16 pb-16 md:pb-0">
      {/*
          SideNav - Desktop navigation
          - hidden md:flex: Only visible on desktop
          - Fixed positioning handled within SideNav component
         */}
      <SideNav />

      {/*
          Main Content Area
          - flex-1: Takes remaining space
          - md:ml-64: Offset by SideNav width on desktop (256px = 64 * 4px)
          - min-h-[calc(100vh-4rem)]: Ensures full viewport height minus TopBar
         */}
      <main className="flex-1 md:ml-64 min-h-[calc(100vh-4rem)]">
        {/*
           Content Container
           - max-w-5xl: Limits content width for readability
           - mx-auto: Centers content
           - Responsive padding: p-4 (mobile) → p-8 (desktop)
           - animate-in: Smooth entrance animation
           */}
        <div className="container mx-auto max-w-5xl p-4 md:p-8 animate-in fade-in duration-500 slide-in-from-bottom-4">
          {children}
        </div>
      </main>
    </div>

    {/*
          BottomNav - Mobile navigation
          - md:hidden: Only visible on mobile
          - Fixed positioning handled within BottomNav component
        */}
    <BottomNav />
  </div>;
}
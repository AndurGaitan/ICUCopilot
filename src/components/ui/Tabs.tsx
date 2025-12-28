import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils/cn';
const Tabs = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({
  className,
  ...props
}, ref) => <div ref={ref} className={cn('w-full', className)} {...props} />);
Tabs.displayName = 'Tabs';
const TabsList = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({
  className,
  ...props
}, ref) => <div ref={ref} className={cn('inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground w-full overflow-x-auto justify-start md:justify-center', className)} {...props} />);
TabsList.displayName = 'TabsList';
interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  activeValue?: string;
  onValueChange?: (value: string) => void;
}
const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(({
  className,
  value,
  activeValue,
  onValueChange,
  onClick,
  ...props
}, ref) => {
  const isActive = value === activeValue;
  return <button ref={ref} role="tab" aria-selected={isActive} onClick={e => {
    onValueChange?.(value);
    onClick?.(e);
  }} className={cn('inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50', isActive && 'bg-background text-foreground shadow-sm', className)} {...props} />;
});
TabsTrigger.displayName = 'TabsTrigger';
interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  activeValue?: string;
}
const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(({
  className,
  value,
  activeValue,
  ...props
}, ref) => {
  if (value !== activeValue) return null;
  return <div ref={ref} role="tabpanel" className={cn('mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 zoom-in-95 duration-200', className)} {...props} />;
});
TabsContent.displayName = 'TabsContent';
export { Tabs, TabsList, TabsTrigger, TabsContent };
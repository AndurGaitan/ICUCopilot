import React, { forwardRef, Children, cloneElement, isValidElement } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils/cn';
const Accordion = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({
  className,
  ...props
}, ref) => <div ref={ref} className={cn('w-full', className)} {...props} />);
Accordion.displayName = 'Accordion';
interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  isOpen?: boolean;
  onToggle?: () => void;
}
const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(({
  className,
  value,
  isOpen,
  onToggle,
  children,
  ...props
}, ref) => {
  return <div ref={ref} className={cn('border-b', className)} {...props}>
        {Children.map(children, child => {
      if (isValidElement(child)) {
        return cloneElement(child as React.ReactElement<any>, {
          isOpen,
          onToggle
        });
      }
      return child;
    })}
      </div>;
});
AccordionItem.displayName = 'AccordionItem';
interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen?: boolean;
  onToggle?: () => void;
}
const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(({
  className,
  children,
  isOpen,
  onToggle,
  ...props
}, ref) => <button ref={ref} onClick={onToggle} className={cn('flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180', className)} {...props}>
      {children}
      <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')} />
    </button>);
AccordionTrigger.displayName = 'AccordionTrigger';
interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen?: boolean;
}
const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(({
  className,
  children,
  isOpen,
  ...props
}, ref) => <div ref={ref} className={cn('overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down', !isOpen && 'hidden', className)} {...props}>
      <div className="pb-4 pt-0">{children}</div>
    </div>);
AccordionContent.displayName = 'AccordionContent';
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
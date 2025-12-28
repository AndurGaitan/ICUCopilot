import React from 'react';
import { Star } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '../lib/utils/cn';
import { useUserPreferences } from '../lib/hooks/useUserPreferences';
interface FavoriteButtonProps {
  toolId: string;
  className?: string;
}
export function FavoriteButton({
  toolId,
  className
}: FavoriteButtonProps) {
  const {
    favorites,
    toggleFavorite
  } = useUserPreferences();
  const isFavorite = favorites.includes(toolId);
  return <Button variant="ghost" size="icon" onClick={e => {
    e.stopPropagation();
    toggleFavorite(toolId);
  }} className={cn('hover:bg-transparent', className)} aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
      <Star className={cn('h-5 w-5 transition-colors', isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground')} />
    </Button>;
}
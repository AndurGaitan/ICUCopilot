import React, { useEffect, useState, useRef } from 'react';
import { Search } from 'lucide-react';
import { Input } from './ui/Input';
import { useNavigate } from 'react-router-dom';
import { Tool } from '../lib/types';
// Mock database of tools
const TOOLS: Tool[] = [{
  id: 'sofa',
  name: 'SOFA Score',
  description: 'Sequential Organ Failure Assessment',
  category: 'score',
  system: 'sepsis',
  path: '/scores/sofa'
}, {
  id: 'apache-ii',
  name: 'APACHE II',
  description: 'Acute Physiology And Chronic Health Evaluation',
  category: 'score',
  system: 'general',
  path: '/scores/apache-ii'
}, {
  id: 'pafi',
  name: 'PaFi Calculator',
  description: 'PaO2/FiO2 Ratio',
  category: 'tool',
  system: 'respiratory',
  path: '/tools/pafi'
}];
export function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<Tool[]>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  useEffect(() => {
    if (query.length > 0) {
      const filtered = TOOLS.filter(tool => tool.name.toLowerCase().includes(query.toLowerCase()) || tool.description.toLowerCase().includes(query.toLowerCase()) || tool.system.toLowerCase().includes(query.toLowerCase()));
      setResults(filtered);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);
  return <div ref={wrapperRef} className="relative w-full max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Buscar score, herramienta..." className="pl-9 bg-muted/50 border-muted-foreground/20" value={query} onChange={e => setQuery(e.target.value)} onFocus={() => query.length > 0 && setIsOpen(true)} />
      </div>

      {isOpen && results.length > 0 && <div className="absolute top-full mt-2 w-full rounded-md border bg-popover shadow-md z-50 overflow-hidden">
          <div className="py-1">
            {results.map(tool => <button key={tool.id} className="w-full text-left px-4 py-2 hover:bg-accent hover:text-accent-foreground text-sm flex flex-col" onClick={() => {
          navigate(tool.path);
          setIsOpen(false);
          setQuery('');
        }}>
                <span className="font-medium">{tool.name}</span>
                <span className="text-xs text-muted-foreground">
                  {tool.description}
                </span>
              </button>)}
          </div>
        </div>}
    </div>;
}
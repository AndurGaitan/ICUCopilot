import React, { useEffect, useState, useRef } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { ScrollArea } from '../components/ui/ScrollArea';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/Alert';
import { Avatar, AvatarFallback } from '../components/ui/Avatar';
import { Send, AlertTriangle, Sparkles, User } from 'lucide-react';
import { cn } from '../lib/utils/cn';
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
export function Chat() {
  const [messages, setMessages] = useState<Message[]>([{
    id: '1',
    role: 'assistant',
    content: 'Hola, soy tu asistente de IA para UCI. ¿En qué puedo ayudarte hoy con tus pacientes?',
    timestamp: new Date()
  }]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);
  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    // Simulate assistant response
    setTimeout(() => {
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Soy un asistente de IA en desarrollo. En el futuro integraré inteligencia artificial avanzada para apoyar decisiones clínicas en UCI.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, responseMessage]);
    }, 1000);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  return <div className="flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)] max-w-5xl mx-auto pb-20 md:pb-0">
      <div className="mb-4 space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              ICU AI Assistant
            </h1>
            <p className="text-sm text-muted-foreground">
              Asistente inteligente para apoyo clínico en UCI — en fase de
              validación.
            </p>
          </div>
        </div>
      </div>

      <Alert variant="warning" className="mb-4">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Advertencia</AlertTitle>
        <AlertDescription>
          Este módulo está en desarrollo y no debe utilizarse para decisiones
          clínicas reales.
          <span className="block mt-1 text-xs opacity-90">
            No reemplaza el juicio clínico ni las decisiones del equipo
            tratante.
          </span>
        </AlertDescription>
      </Alert>

      <Card className="flex-1 flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map(message => <div key={message.id} className={cn('flex gap-3 max-w-[85%] md:max-w-[75%] animate-in fade-in slide-in-from-bottom-2 duration-300', message.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto')}>
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarFallback className={cn(message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-gradient-to-br from-primary/20 to-blue-600/20 dark:from-primary/30 dark:to-blue-600/30')}>
                    {message.role === 'user' ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4 text-primary" />}
                  </AvatarFallback>
                </Avatar>

                <div className={cn('flex flex-col gap-1', message.role === 'user' ? 'items-end' : 'items-start')}>
                  <div className={cn('rounded-2xl px-4 py-3 text-sm shadow-sm', message.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-sm')}>
                    {message.content}
                  </div>
                  <span className="text-[10px] text-muted-foreground px-1">
                    {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
                  </span>
                </div>
              </div>)}
          </div>
        </ScrollArea>

        <div className="p-4 bg-background border-t">
          <div className="flex gap-2">
            <Textarea value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyDown={handleKeyDown} placeholder="Escribe tu consulta clínica..." className="min-h-[50px] max-h-[150px] resize-none" />
            <Button onClick={handleSend} size="icon" className="h-[50px] w-[50px] shrink-0" disabled={!inputValue.trim()}>
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>;
}
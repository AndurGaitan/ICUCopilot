import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { scores } from '../lib/config/scores';
import { systems } from '../lib/config/systems';
export function ScoresList() {
  // Group scores by system for display
  const scoresBySystem = systems.map(system => ({
    ...system,
    systemScores: scores.filter(score => score.systemId === system.id)
  })).filter(group => group.systemScores.length > 0);
  return <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Scores Clínicos</h1>
        <p className="text-muted-foreground mt-1">
          Calculadoras y escalas de evaluación
        </p>
      </div>

      <div className="grid gap-6">
        {scoresBySystem.map(group => <div key={group.id} className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <span className="text-xl">{group.icon}</span>
              <h2 className="text-lg font-semibold">{group.name}</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {group.systemScores.map(score => <Link key={score.id} to={score.route} className="block group">
                  <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-base group-hover:text-primary transition-colors">
                          {score.name}
                        </CardTitle>
                        <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                          {score.type}
                        </Badge>
                      </div>
                      <CardDescription className="line-clamp-2 text-xs mt-1">
                        {score.shortDescription}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-2">
                      <Button variant="ghost" size="sm" className="w-full justify-between text-xs h-8 px-0 hover:bg-transparent hover:text-primary">
                        Calcular <ArrowRight className="h-3 w-3 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>)}
            </div>
          </div>)}
      </div>
    </div>;
}
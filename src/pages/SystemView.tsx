import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ArrowRight, Calculator } from 'lucide-react';
import { systems } from '../lib/config/systems';
import { scores } from '../lib/config/scores';
export function SystemView() {
  const {
    systemId
  } = useParams<{
    systemId: string;
  }>();
  const system = systems.find(s => s.id === systemId);
  const systemScores = scores.filter(score => system?.scores.includes(score.id));
  if (!system) {
    return <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="text-6xl opacity-20">🏥</div>
        <h2 className="text-2xl font-bold">Sistema no encontrado</h2>
        <p className="text-muted-foreground">
          El sistema que buscas no existe.
        </p>
        <Link to="/">
          <Button variant="outline">Volver al inicio</Button>
        </Link>
      </div>;
  }
  return <div className="space-y-8 pb-20">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="text-5xl">{system.icon}</div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{system.name}</h1>
            <p className="text-muted-foreground mt-1">{system.description}</p>
          </div>
        </div>
      </div>

      {systemScores.length > 0 ? <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-xl font-semibold">Scores y Herramientas</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {systemScores.map(score => <Link key={score.id} to={score.route} className="block group">
                <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {score.name}
                      </CardTitle>
                      <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                        {score.type}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm mt-2">
                      {score.shortDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button variant="ghost" size="sm" className="w-full justify-between text-xs h-9 px-0 hover:bg-transparent hover:text-primary">
                      Calcular <ArrowRight className="h-3 w-3 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>)}
          </div>
        </div> : <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="text-4xl opacity-20 mb-4">{system.icon}</div>
            <h3 className="font-semibold mb-2">Próximamente</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Estamos trabajando en agregar más scores y herramientas para este
              sistema.
            </p>
          </CardContent>
        </Card>}

      <div className="pt-4">
        <Link to="/scores">
          <Button variant="outline" className="gap-2">
            Ver todos los scores
          </Button>
        </Link>
      </div>
    </div>;
}
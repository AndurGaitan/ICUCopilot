import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench } from 'lucide-react';
export function ToolsList() {
  const tools = [{
    id: 'pafi',
    name: 'Calculadora PaFi',
    description: 'Relación PaO2/FiO2 para evaluar SDRA e injuria pulmonar.',
    route: '/tools/pafi',
    status: 'active'
  }, {
    id: 'mech-power',
    name: 'Potencia Mecánica',
    description: 'Energía entregada al sistema respiratorio por minuto.',
    route: '#',
    status: 'coming-soon'
  }, {
    id: 'nutric-req',
    name: 'Requerimientos Nutricionales',
    description: 'Cálculo de calorías y proteínas según peso y condición.',
    route: '#',
    status: 'coming-soon'
  }];
  return <div className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Herramientas</h1>
        <p className="text-muted-foreground mt-1">
          Utilidades rápidas de cálculo
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tools.map(tool => <div key={tool.id} className={tool.status === 'active' ? 'block' : 'opacity-60'}>
            {tool.status === 'active' ? <Link to={tool.route} className="block group h-full">
                <ToolCard tool={tool} />
              </Link> : <div className="h-full cursor-not-allowed">
                <ToolCard tool={tool} />
              </div>}
          </div>)}
      </div>
    </div>;
}
function ToolCard({
  tool
}: {
  tool: any;
}) {
  return <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-base group-hover:text-primary transition-colors">
              {tool.name}
            </CardTitle>
          </div>
          {tool.status === 'coming-soon' && <Badge variant="outline" className="text-[10px]">
              Próximamente
            </Badge>}
        </div>
        <CardDescription className="text-xs mt-1">
          {tool.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        {tool.status === 'active' && <Button variant="ghost" size="sm" className="w-full justify-between text-xs h-8 px-0 hover:bg-transparent hover:text-primary">
            Abrir <ArrowRight className="h-3 w-3 ml-2" />
          </Button>}
      </CardContent>
    </Card>;
}
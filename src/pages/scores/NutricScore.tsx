import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { FavoriteButton } from '../../components/FavoriteButton';
import { calculateNutric, NutricInputs } from '../../lib/scores/nutric';
export function NutricScore() {
  const [inputs, setInputs] = useState<NutricInputs>({
    age: 50,
    apacheII: 10,
    sofa: 2,
    comorbidities: 0,
    daysHospitalToIcu: 0,
    il6: undefined
  });
  const result = calculateNutric(inputs);
  const updateInput = (key: keyof NutricInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">NUTRIC Score</h1>
          <p className="text-muted-foreground mt-1">
            Nutrition Risk in the Critically Ill
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Nutrición</Badge>
            <Badge variant="secondary">Metabólico</Badge>
          </div>
        </div>
        <FavoriteButton toolId="nutric" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Variables</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Edad</Label>
                <Input type="number" value={inputs.age} onChange={e => updateInput('age', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>APACHE II Score</Label>
                <Input type="number" value={inputs.apacheII} onChange={e => updateInput('apacheII', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>SOFA Score</Label>
                <Input type="number" value={inputs.sofa} onChange={e => updateInput('sofa', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>Comorbilidades</Label>
                <Select value={inputs.comorbidities} onChange={e => updateInput('comorbidities', Number(e.target.value))}>
                  <option value={0}>0-1 comorbilidades</option>
                  <option value={2}>2 o más comorbilidades</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Días desde ingreso hospitalario hasta UCI</Label>
                <Select value={inputs.daysHospitalToIcu} onChange={e => updateInput('daysHospitalToIcu', Number(e.target.value))}>
                  <option value={0}>&lt; 1 día</option>
                  <option value={1}>1 o más días</option>
                </Select>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <Label>Interleucina-6 (Opcional)</Label>
                <Input type="number" placeholder="Opcional" value={inputs.il6 || ''} onChange={e => updateInput('il6', e.target.value ? Number(e.target.value) : undefined)} />
                <p className="text-xs text-muted-foreground">
                  Si no está disponible, el score se calcula sobre 9 puntos.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca de NUTRIC
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                Identifica pacientes críticos que se benefician más de la
                terapia nutricional agresiva.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Heyland DK, Dhaliwal R, Jiang X, Day AG. Identifying
                  critically ill patients who benefit the most from nutrition
                  therapy: the development and initial validation of a novel
                  risk assessment tool. Crit Care. 2011;15(6):R268.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="sticky top-24 space-y-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Resultado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold text-primary">
                    {result.score}
                  </span>
                  <span className="text-muted-foreground">
                    / {inputs.il6 !== undefined ? '10' : '9'}
                  </span>
                </div>
                <div className="mt-2">
                  <Badge variant={result.risk.includes('Alto') ? 'destructive' : 'secondary'}>
                    {result.risk}
                  </Badge>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  {result.interpretation}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
}
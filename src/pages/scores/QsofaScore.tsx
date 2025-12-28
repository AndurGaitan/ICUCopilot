import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Switch } from '../../components/ui/Switch';
import { FavoriteButton } from '../../components/FavoriteButton';
import { calculateQsofa, QsofaInputs } from '../../lib/scores/qsofa';
export function QsofaScore() {
  const [inputs, setInputs] = useState<QsofaInputs>({
    respRate: 16,
    alteredMentation: false,
    systolicBp: 120
  });
  const result = calculateQsofa(inputs);
  const updateInput = (key: keyof QsofaInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">qSOFA</h1>
          <p className="text-muted-foreground mt-1">
            Quick Sepsis Related Organ Failure Assessment
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Sepsis</Badge>
            <Badge variant="secondary">Screening</Badge>
          </div>
        </div>
        <FavoriteButton toolId="qsofa" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Criterios Clínicos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Frecuencia Respiratoria (rpm)</Label>
                <Input type="number" value={inputs.respRate} onChange={e => updateInput('respRate', Number(e.target.value))} />
                <p className="text-xs text-muted-foreground">
                  Criterio positivo si ≥ 22 rpm
                </p>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-0.5">
                  <Label>Alteración del estado mental</Label>
                  <p className="text-xs text-muted-foreground">
                    Glasgow &lt; 15
                  </p>
                </div>
                <Switch checked={inputs.alteredMentation} onCheckedChange={checked => updateInput('alteredMentation', checked)} />
              </div>

              <div className="space-y-2">
                <Label>Presión Arterial Sistólica (mmHg)</Label>
                <Input type="number" value={inputs.systolicBp} onChange={e => updateInput('systolicBp', Number(e.target.value))} />
                <p className="text-xs text-muted-foreground">
                  Criterio positivo si ≤ 100 mmHg
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca de qSOFA
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                Herramienta simple de cabecera para identificar pacientes con
                infección sospechada que tienen alto riesgo de malos resultados.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Singer M, Deutschman CS, Seymour CW, Shankar-Hari M, Annane D,
                  Bauer M, et al. The Third International Consensus Definitions
                  for Sepsis and Septic Shock (Sepsis-3). JAMA.
                  2016;315(8):801–10.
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
                  Puntaje
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold text-primary">
                    {result.score}
                  </span>
                  <span className="text-muted-foreground">/ 3</span>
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
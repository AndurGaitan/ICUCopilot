import React, { useState, Component } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { FavoriteButton } from '../../components/FavoriteButton';
import { calculateLis, LisInputs } from '../../lib/scores/lis';
export function LisScore() {
  const [inputs, setInputs] = useState<LisInputs>({
    chestXray: 0,
    hypoxemia: 0,
    peep: 0,
    compliance: 0
  });
  const result = calculateLis(inputs);
  const updateInput = (key: keyof LisInputs, value: number) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Lung Injury Score (LIS)
          </h1>
          <p className="text-muted-foreground mt-1">
            Score de Murray para SDRA
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Respiratorio</Badge>
            <Badge variant="secondary">SDRA</Badge>
          </div>
        </div>
        <FavoriteButton toolId="lis" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Componentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Consolidación en Rx Tórax</Label>
                <Select value={inputs.chestXray} onChange={e => updateInput('chestXray', Number(e.target.value))}>
                  <option value={0}>Sin consolidación alveolar (0 pts)</option>
                  <option value={1}>1 cuadrante (1 pt)</option>
                  <option value={2}>2 cuadrantes (2 pts)</option>
                  <option value={3}>3 cuadrantes (3 pts)</option>
                  <option value={4}>4 cuadrantes (4 pts)</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Hipoxemia (PaO2/FiO2)</Label>
                <Select value={inputs.hypoxemia} onChange={e => updateInput('hypoxemia', Number(e.target.value))}>
                  <option value={0}>≥ 300 (0 pts)</option>
                  <option value={1}>225 - 299 (1 pt)</option>
                  <option value={2}>175 - 224 (2 pts)</option>
                  <option value={3}>100 - 174 (3 pts)</option>
                  <option value={4}>&lt; 100 (4 pts)</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>PEEP (cmH2O)</Label>
                <Select value={inputs.peep} onChange={e => updateInput('peep', Number(e.target.value))}>
                  <option value={0}>≤ 5 (0 pts)</option>
                  <option value={1}>6 - 8 (1 pt)</option>
                  <option value={2}>9 - 11 (2 pts)</option>
                  <option value={3}>12 - 14 (3 pts)</option>
                  <option value={4}>≥ 15 (4 pts)</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Compliance (ml/cmH2O)</Label>
                <Select value={inputs.compliance} onChange={e => updateInput('compliance', Number(e.target.value))}>
                  <option value={0}>≥ 80 (0 pts)</option>
                  <option value={1}>60 - 79 (1 pt)</option>
                  <option value={2}>40 - 59 (2 pts)</option>
                  <option value={3}>20 - 39 (3 pts)</option>
                  <option value={4}>≤ 19 (4 pts)</option>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca del LIS
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                El Lung Injury Score (Score de Murray) cuantifica la severidad
                de la injuria pulmonar aguda y el SDRA.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Murray JF, Matthay MA, Luce JM, Flick MR. An expanded
                  definition of the adult respiratory distress syndrome. Am Rev
                  Respir Dis. 1988;138(3):720–3.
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
                    {result.total.toFixed(1)}
                  </span>
                  <span className="text-muted-foreground">pts</span>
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
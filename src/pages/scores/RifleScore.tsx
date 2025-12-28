import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { FavoriteButton } from '../../components/FavoriteButton';
import { calculateRifle, RifleInputs } from '../../lib/scores/rifle';
export function RifleScore() {
  const [inputs, setInputs] = useState<RifleInputs>({
    creatinineIncrease: 'none',
    gfrDecrease: 'none',
    urineOutput: 'normal'
  });
  const result = calculateRifle(inputs);
  const updateInput = (key: keyof RifleInputs, value: string) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">RIFLE</h1>
          <p className="text-muted-foreground mt-1">
            Criterios de Injuria Renal Aguda
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Renal</Badge>
            <Badge variant="secondary">Falla Orgánica</Badge>
          </div>
        </div>
        <FavoriteButton toolId="rifle" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Criterios</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Aumento de Creatinina Sérica</Label>
                <Select value={inputs.creatinineIncrease} onChange={e => updateInput('creatinineIncrease', e.target.value)}>
                  <option value="none">Sin cambios significativos</option>
                  <option value="x1.5">x 1.5 valor basal</option>
                  <option value="x2">x 2 valor basal</option>
                  <option value="x3">x 3 valor basal (o ≥ 4 mg/dL)</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Disminución de Tasa de Filtrado Glomerular (GFR)</Label>
                <Select value={inputs.gfrDecrease} onChange={e => updateInput('gfrDecrease', e.target.value)}>
                  <option value="none">Sin cambios significativos</option>
                  <option value="25">&gt; 25%</option>
                  <option value="50">&gt; 50%</option>
                  <option value="75">&gt; 75%</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Diuresis (Urine Output)</Label>
                <Select value={inputs.urineOutput} onChange={e => updateInput('urineOutput', e.target.value)}>
                  <option value="normal">Normal (&gt; 0.5 ml/kg/h)</option>
                  <option value="low_6h">&lt; 0.5 ml/kg/h x 6 hrs</option>
                  <option value="low_12h">&lt; 0.5 ml/kg/h x 12 hrs</option>
                  <option value="anuria_12h">
                    &lt; 0.3 ml/kg/h x 24 hrs o Anuria x 12 hrs
                  </option>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca de RIFLE
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                Clasificación de severidad de la injuria renal aguda: Risk,
                Injury, Failure, Loss, End-stage.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Bellomo R, Ronco C, Kellum JA, Mehta RL, Palevsky P; Acute
                  Dialysis Quality Initiative workgroup. Acute renal failure –
                  definition, outcome measures, animal models, fluid therapy and
                  information technology needs: the Second International
                  Consensus Conference of the Acute Dialysis Quality Initiative
                  (ADQI) Group. Crit Care. 2004;8(4):R204–12.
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
                  Estadío
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">
                    {result.class}
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  {result.description}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
}
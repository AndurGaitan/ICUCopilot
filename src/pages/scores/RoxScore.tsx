import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { FavoriteButton } from '../../components/FavoriteButton';
import { calculateRox } from '../../lib/scores/rox';
import { RoxInputs } from '../../lib/types';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/Alert';
import { AlertTriangle } from 'lucide-react';
export function RoxScore() {
  const [inputs, setInputs] = useState<RoxInputs>({
    spo2: 95,
    fio2: 0.5,
    respiratoryRate: 20,
    timePoint: '2h'
  });
  const {
    roxValue
  } = calculateRox(inputs);
  const updateInput = (key: keyof RoxInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">ROX Index</h1>
          <p className="text-muted-foreground mt-1">
            Respiratory Rate-Oxygenation
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Respiratorio</Badge>
            <Badge variant="secondary">CNAF</Badge>
          </div>
        </div>
        <FavoriteButton toolId="rox" />
      </div>

      <Alert variant="warning" className="mb-4">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Seguridad</AlertTitle>
        <AlertDescription>
          Herramienta de apoyo clínico. No reemplaza el juicio del equipo
          tratante.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Parámetros</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>SpO2 (%)</Label>
                <Input type="number" min="0" max="100" value={inputs.spo2} onChange={e => updateInput('spo2', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>FiO2 (0.21 - 1.0)</Label>
                <Input type="number" step="0.01" min="0.21" max="1.0" value={inputs.fio2} onChange={e => updateInput('fio2', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>Frecuencia Respiratoria (rpm)</Label>
                <Input type="number" min="0" value={inputs.respiratoryRate} onChange={e => updateInput('respiratoryRate', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>Tiempo en CNAF (Opcional)</Label>
                <Select value={inputs.timePoint} onChange={e => updateInput('timePoint', e.target.value)}>
                  <option value="2h">2 horas</option>
                  <option value="6h">6 horas</option>
                  <option value="12h">12 horas</option>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca del ROX Index
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                Índice utilizado para estimar probabilidad de éxito/fracaso de
                cánula nasal de alto flujo (HFNC) en insuficiencia respiratoria
                hipoxémica.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Roca O, Messika J, Caralt B, et al. Predicting success of
                  high-flow nasal cannula in pneumonia patients with acute
                  respiratory failure: the ROX index.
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
                  ROX Index
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold text-primary">
                    {roxValue}
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  En el estudio original sobre HFNC en neumonía, valores de ROX
                  ≥ 4,88 a las 12 h se asociaron con mayor probabilidad de éxito
                  de HFNC. Interpretar en el contexto clínico.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
}
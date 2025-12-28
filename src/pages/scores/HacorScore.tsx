import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { FavoriteButton } from '../../components/FavoriteButton';
import { calculateHacor } from '../../lib/scores/hacor';
import { HacorInputs } from '../../lib/types';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/Alert';
import { AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils/cn';
export function HacorScore() {
  const [inputs, setInputs] = useState<HacorInputs>({
    heartRate: 80,
    ph: 7.4,
    consciousness: 'normal',
    pao2: 90,
    fio2: 0.21,
    respiratoryRate: 16
  });
  const {
    totalScore,
    breakdown
  } = calculateHacor(inputs);
  const updateInput = (key: keyof HacorInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">HACOR Score</h1>
          <p className="text-muted-foreground mt-1">
            Predicción de falla de VNI
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Respiratorio</Badge>
            <Badge variant="secondary">VNI</Badge>
          </div>
        </div>
        <FavoriteButton toolId="hacor" />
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
              <CardTitle>Parámetros Clínicos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Frecuencia Cardíaca (lpm)</Label>
                <Input type="number" value={inputs.heartRate} onChange={e => updateInput('heartRate', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>pH Arterial</Label>
                <Input type="number" step="0.01" value={inputs.ph} onChange={e => updateInput('ph', Number(e.target.value))} />
              </div>

              <div className="space-y-2">
                <Label>Nivel de Conciencia</Label>
                <Select value={inputs.consciousness} onChange={e => updateInput('consciousness', e.target.value)}>
                  <option value="normal">Normal (GCS 15)</option>
                  <option value="mild">Levemente alterado (GCS 13-14)</option>
                  <option value="moderate">Moderado (GCS 11-12)</option>
                  <option value="severe">Severo (GCS ≤ 10)</option>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>PaO2 (mmHg)</Label>
                  <Input type="number" value={inputs.pao2} onChange={e => updateInput('pao2', Number(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label>FiO2 (0.21 - 1.0)</Label>
                  <Input type="number" step="0.01" min="0.21" max="1.0" value={inputs.fio2} onChange={e => updateInput('fio2', Number(e.target.value))} />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Frecuencia Respiratoria (rpm)</Label>
                <Input type="number" value={inputs.respiratoryRate} onChange={e => updateInput('respiratoryRate', Number(e.target.value))} />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca del HACOR Score
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                Score diseñado para predecir riesgo de fracaso de ventilación no
                invasiva (VNI) en insuficiencia respiratoria aguda.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Duan J, Han X, Bai L, Zhou L, Huang S. HACOR score to predict
                  failure of noninvasive ventilation in hypoxemic respiratory
                  failure.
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
                  Puntaje Total
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold text-primary">
                    {totalScore}
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  En estudios observacionales, puntajes HACOR más altos
                  obtenidos 1–2 h después de iniciar VNI se asociaron con mayor
                  riesgo de fracaso de VNI e intubación.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Desglose</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(breakdown).map(([key, value]) => <div key={key} className="flex justify-between text-sm">
                    <span className="font-mono text-muted-foreground">
                      {key}
                    </span>
                    <span className={cn('font-medium', value > 0 ? 'text-destructive' : 'text-foreground')}>
                      {value}
                    </span>
                  </div>)}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
}
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { calculateApacheII } from '../../lib/scores/apacheII';
import { ApacheIIInputs } from '../../lib/types';
import { FavoriteButton } from '../../components/FavoriteButton';
import { useUserPreferences } from '../../lib/hooks/useUserPreferences';
export function ApacheIIScore() {
  const {
    addRecent
  } = useUserPreferences();
  useEffect(() => {
    addRecent('apache-ii');
  }, []);
  const [inputs, setInputs] = useState<ApacheIIInputs>({
    temp: 37,
    map: 85,
    heartRate: 80,
    respRate: 16,
    oxygenation: 90,
    ph: 7.4,
    sodium: 140,
    potassium: 4.0,
    creatinine: 1.0,
    hematocrit: 40,
    wbc: 8,
    gcs: 15,
    age: 50,
    chronicHealth: false,
    admissionType: 'elective'
  });
  const result = calculateApacheII(inputs);
  const updateInput = (key: keyof ApacheIIInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">APACHE II</h1>
          <p className="text-muted-foreground mt-1">
            Acute Physiology And Chronic Health Evaluation II
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Severidad</Badge>
            <Badge variant="secondary">Ingreso UCI</Badge>
          </div>
        </div>
        <FavoriteButton toolId="apache-ii" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 space-y-6">
          {/* Physiological Variables */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Variables Fisiológicas (APS)
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Temperatura Rectal (°C)</Label>
                <Input type="number" step="0.1" value={inputs.temp} onChange={e => updateInput('temp', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>PAM (mmHg)</Label>
                <Input type="number" value={inputs.map} onChange={e => updateInput('map', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Frecuencia Cardíaca (lpm)</Label>
                <Input type="number" value={inputs.heartRate} onChange={e => updateInput('heartRate', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Frecuencia Respiratoria (rpm)</Label>
                <Input type="number" value={inputs.respRate} onChange={e => updateInput('respRate', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>PaO2 (mmHg) o Gradiente A-a</Label>
                <Input type="number" value={inputs.oxygenation} onChange={e => updateInput('oxygenation', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>pH Arterial</Label>
                <Input type="number" step="0.01" value={inputs.ph} onChange={e => updateInput('ph', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Sodio (mEq/L)</Label>
                <Input type="number" value={inputs.sodium} onChange={e => updateInput('sodium', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Potasio (mEq/L)</Label>
                <Input type="number" step="0.1" value={inputs.potassium} onChange={e => updateInput('potassium', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Creatinina (mg/dL)</Label>
                <Input type="number" step="0.1" value={inputs.creatinine} onChange={e => updateInput('creatinine', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Hematocrito (%)</Label>
                <Input type="number" value={inputs.hematocrit} onChange={e => updateInput('hematocrit', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Leucocitos (x10³/mm³)</Label>
                <Input type="number" step="0.1" value={inputs.wbc} onChange={e => updateInput('wbc', Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Glasgow (GCS)</Label>
                <Input type="number" min="3" max="15" value={inputs.gcs} onChange={e => updateInput('gcs', Number(e.target.value))} />
              </div>
            </CardContent>
          </Card>

          {/* Age & Chronic Health */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Edad y Antecedentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Edad (años)</Label>
                <Input type="number" value={inputs.age} onChange={e => updateInput('age', Number(e.target.value))} />
              </div>

              <div className="flex items-center space-x-2 border p-3 rounded-md">
                <input type="checkbox" id="chronic" checked={inputs.chronicHealth} onChange={e => updateInput('chronicHealth', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                <Label htmlFor="chronic" className="font-normal cursor-pointer">
                  Enfermedad crónica severa o inmunocompromiso
                </Label>
              </div>

              {inputs.chronicHealth && <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                  <Label>Tipo de Admisión</Label>
                  <Select value={inputs.admissionType} onChange={e => updateInput('admissionType', e.target.value)}>
                    <option value="elective">Electiva</option>
                    <option value="emergency">
                      Emergencia / No quirúrgica
                    </option>
                  </Select>
                </div>}
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca de APACHE II
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                Score de severidad para clasificar pacientes al ingreso a UCI.
                Predice mortalidad en grupos, no individualmente.
              </p>
              <p className="mb-2 text-xs italic">
                {' '}
                // TODO: validar tabla de puntuación con protocolo clínico
                local.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Knaus WA, Draper EA, Wagner DP, Zimmerman JE. APACHE II: a
                  severity of disease classification system. Crit Care Med.
                  1985;13(10):818–29.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Result Sticky */}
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
                    {result.total}
                  </span>
                  <span className="text-muted-foreground">pts</span>
                </div>
                <div className="mt-4 space-y-2 text-sm border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Fisiológico (APS)
                    </span>
                    <span>{result.aps}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Edad</span>
                    <span>{result.agePoints}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Crónico</span>
                    <span>{result.chronicPoints}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
}
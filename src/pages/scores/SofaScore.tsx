import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/Tabs';
import { Badge } from '../../components/ui/Badge';
import { calculateSofa } from '../../lib/scores/sofa';
import { SofaInputs } from '../../lib/types';
import { FavoriteButton } from '../../components/FavoriteButton';
import { useUserPreferences } from '../../lib/hooks/useUserPreferences';
import { cn } from '../../lib/utils/cn';
export function SofaScore() {
  const {
    addRecent
  } = useUserPreferences();
  useEffect(() => {
    addRecent('sofa');
  }, []);
  const [inputs, setInputs] = useState<SofaInputs>({
    pafi: 400,
    platelets: 200,
    bilirubin: 0.5,
    map: 80,
    vasopressors: 'none',
    gcs: 15,
    creatinine: 0.8,
    urineOutput: 2000
  });
  const [activeTab, setActiveTab] = useState('respiratory');
  const result = calculateSofa(inputs);
  const updateInput = (key: keyof SofaInputs, value: any) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">SOFA Score</h1>
          <p className="text-muted-foreground mt-1">
            Sequential Organ Failure Assessment
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Sepsis</Badge>
            <Badge variant="secondary">Falla Orgánica</Badge>
            <Badge variant="secondary">Pronóstico</Badge>
          </div>
        </div>
        <FavoriteButton toolId="sofa" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Input Section */}
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader className="pb-4">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid grid-cols-3 md:grid-cols-6 mb-4 h-auto gap-1">
                  <TabsTrigger value="respiratory" activeValue={activeTab}>
                    Resp
                  </TabsTrigger>
                  <TabsTrigger value="coagulation" activeValue={activeTab}>
                    Coag
                  </TabsTrigger>
                  <TabsTrigger value="liver" activeValue={activeTab}>
                    Hígado
                  </TabsTrigger>
                  <TabsTrigger value="cardiovascular" activeValue={activeTab}>
                    CV
                  </TabsTrigger>
                  <TabsTrigger value="cns" activeValue={activeTab}>
                    SNC
                  </TabsTrigger>
                  <TabsTrigger value="renal" activeValue={activeTab}>
                    Renal
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="respiratory" activeValue={activeTab} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="pafi">PaO2/FiO2 (mmHg)</Label>
                    <Input id="pafi" type="number" value={inputs.pafi} onChange={e => updateInput('pafi', Number(e.target.value))} />
                    <p className="text-xs text-muted-foreground">
                      Puntaje parcial:{' '}
                      <span className="font-bold text-primary">
                        {result.breakdown.respiratory}
                      </span>
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="coagulation" activeValue={activeTab} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="platelets">Plaquetas (x10³/mm³)</Label>
                    <Input id="platelets" type="number" value={inputs.platelets} onChange={e => updateInput('platelets', Number(e.target.value))} />
                    <p className="text-xs text-muted-foreground">
                      Puntaje parcial:{' '}
                      <span className="font-bold text-primary">
                        {result.breakdown.coagulation}
                      </span>
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="liver" activeValue={activeTab} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bilirubin">Bilirrubina (mg/dL)</Label>
                    <Input id="bilirubin" type="number" step="0.1" value={inputs.bilirubin} onChange={e => updateInput('bilirubin', Number(e.target.value))} />
                    <p className="text-xs text-muted-foreground">
                      Puntaje parcial:{' '}
                      <span className="font-bold text-primary">
                        {result.breakdown.liver}
                      </span>
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="cardiovascular" activeValue={activeTab} className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="map">Tensión Arterial Media (mmHg)</Label>
                      <Input id="map" type="number" value={inputs.map} onChange={e => updateInput('map', Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vasopressors">Vasopresores</Label>
                      <Select id="vasopressors" value={inputs.vasopressors} onChange={e => updateInput('vasopressors', e.target.value)}>
                        <option value="none">Sin vasopresores</option>
                        <option value="dopamine_low">Dopamina ≤ 5</option>
                        <option value="dopamine_med">Dopamina &gt; 5</option>
                        <option value="dopamine_high">Dopamina &gt; 15</option>
                        <option value="dobutamine">
                          Dobutamina (cualquier dosis)
                        </option>
                        <option value="epi_norepi_low">Epi/Norepi ≤ 0.1</option>
                        <option value="epi_norepi_high">
                          Epi/Norepi &gt; 0.1
                        </option>
                      </Select>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Puntaje parcial:{' '}
                      <span className="font-bold text-primary">
                        {result.breakdown.cardiovascular}
                      </span>
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="cns" activeValue={activeTab} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="gcs">Escala de Glasgow (3-15)</Label>
                    <Input id="gcs" type="number" min="3" max="15" value={inputs.gcs} onChange={e => updateInput('gcs', Number(e.target.value))} />
                    <p className="text-xs text-muted-foreground">
                      Puntaje parcial:{' '}
                      <span className="font-bold text-primary">
                        {result.breakdown.cns}
                      </span>
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="renal" activeValue={activeTab} className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="creatinine">Creatinina (mg/dL)</Label>
                      <Input id="creatinine" type="number" step="0.1" value={inputs.creatinine} onChange={e => updateInput('creatinine', Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="urineOutput">
                        Diuresis (mL/día) - Opcional
                      </Label>
                      <Input id="urineOutput" type="number" value={inputs.urineOutput} onChange={e => updateInput('urineOutput', Number(e.target.value))} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Puntaje parcial:{' '}
                      <span className="font-bold text-primary">
                        {result.breakdown.renal}
                      </span>
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardHeader>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca del SOFA
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                El score SOFA describe la disfunción orgánica secuencial.
                Puntajes más altos se asocian con mayor mortalidad.
              </p>
              <p className="mb-2 text-xs italic">
                {' '}
                // TODO: validar rangos clínicos específicos con intensivista
                local.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Vincent JL, Moreno R, Takala J, Willatts S, De Mendonça A,
                  Bruining H, et al. The SOFA (Sepsis-related Organ Failure
                  Assessment) score to describe organ dysfunction/failure.
                  Intensive Care Med. 1996;22(7):707–10.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Result Section (Sticky on desktop) */}
        <div className="md:col-span-4">
          <div className="sticky top-24 space-y-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                  Resultado Total
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold text-primary">
                    {result.total}
                  </span>
                  <span className="text-muted-foreground">/ 24</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Puntajes altos se asocian con mayor riesgo de mortalidad en
                  estudios poblacionales. No sustituye el juicio clínico.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Desglose</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(result.breakdown).map(([key, value]) => <div key={key} className="flex justify-between text-sm">
                    <span className="capitalize text-muted-foreground">
                      {key === 'cns' ? 'SNC' : key}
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
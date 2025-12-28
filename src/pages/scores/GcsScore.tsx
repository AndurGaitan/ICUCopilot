import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { FavoriteButton } from '../../components/FavoriteButton';
import { calculateGcs, GcsInputs } from '../../lib/scores/gcs';
export function GcsScore() {
  const [inputs, setInputs] = useState<GcsInputs>({
    eye: 4,
    verbal: 5,
    motor: 6
  });
  const result = calculateGcs(inputs);
  const updateInput = (key: keyof GcsInputs, value: number) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };
  return <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Escala de Glasgow (GCS)
          </h1>
          <p className="text-muted-foreground mt-1">
            Evaluación del nivel de conciencia
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Neurológico</Badge>
            <Badge variant="secondary">Coma</Badge>
          </div>
        </div>
        <FavoriteButton toolId="gcs" />
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Respuestas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Apertura Ocular (O)</Label>
                <Select value={inputs.eye} onChange={e => updateInput('eye', Number(e.target.value))}>
                  <option value={4}>4 - Espontánea</option>
                  <option value={3}>3 - A la orden verbal</option>
                  <option value={2}>2 - Al dolor</option>
                  <option value={1}>1 - Ninguna</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Respuesta Verbal (V)</Label>
                <Select value={inputs.verbal} onChange={e => updateInput('verbal', Number(e.target.value))}>
                  <option value={5}>5 - Orientado y conversando</option>
                  <option value={4}>4 - Desorientado y conversando</option>
                  <option value={3}>3 - Palabras inapropiadas</option>
                  <option value={2}>2 - Sonidos incomprensibles</option>
                  <option value={1}>1 - Ninguna</option>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Respuesta Motora (M)</Label>
                <Select value={inputs.motor} onChange={e => updateInput('motor', Number(e.target.value))}>
                  <option value={6}>6 - Obedece órdenes</option>
                  <option value={5}>5 - Localiza el dolor</option>
                  <option value={4}>4 - Retirada (flexión normal)</option>
                  <option value={3}>3 - Flexión anormal (decorticación)</option>
                  <option value={2}>2 - Extensión (descerebración)</option>
                  <option value={1}>1 - Ninguna</option>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              Acerca de GCS
            </h3>
            <div className="text-sm text-muted-foreground/80 bg-muted/30 p-4 rounded-lg border">
              <p className="mb-2">
                Escala estándar para evaluar el nivel de conciencia y severidad
                del trauma craneoencefálico.
              </p>
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-semibold">Referencia:</p>
                <p className="text-xs italic">
                  Teasdale G, Jennett B. Assessment of coma and impaired
                  consciousness. A practical scale. Lancet. 1974;2(7872):81–4.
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
                    {result.total}
                  </span>
                  <span className="text-muted-foreground">/ 15</span>
                </div>
                <div className="mt-2 text-sm text-muted-foreground font-mono bg-background/50 p-1 rounded inline-block">
                  {result.breakdown}
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">
                  Severidad: {result.severity}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
}
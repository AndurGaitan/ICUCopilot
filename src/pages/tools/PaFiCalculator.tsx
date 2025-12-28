import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Label } from '../../components/ui/Label';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { calculatePaFi, getPaFiInterpretation } from '../../lib/utils/calculations';
import { FavoriteButton } from '../../components/FavoriteButton';
import { useUserPreferences } from '../../lib/hooks/useUserPreferences';
export function PaFiCalculator() {
  const {
    addRecent
  } = useUserPreferences();
  useEffect(() => {
    addRecent('pafi');
  }, []);
  const [paO2, setPaO2] = useState(90);
  const [fiO2, setFiO2] = useState(0.21);
  const result = calculatePaFi(paO2, fiO2);
  const interpretation = getPaFiInterpretation(result);
  return <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Calculadora PaFi
          </h1>
          <p className="text-muted-foreground mt-1">
            Índice PaO2 / FiO2 (Kirby)
          </p>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary">Respiratorio</Badge>
            <Badge variant="secondary">SDRA</Badge>
          </div>
        </div>
        <FavoriteButton toolId="pafi" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos de Entrada</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pao2">PaO2 (mmHg)</Label>
            <Input id="pao2" type="number" value={paO2} onChange={e => setPaO2(Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fio2">FiO2 (0.21 - 1.0)</Label>
            <Input id="fio2" type="number" step="0.01" max="1.0" min="0.21" value={fiO2} onChange={e => setFiO2(Number(e.target.value))} />
            <p className="text-xs text-muted-foreground">
              Puede ingresar decimal (0.5) o porcentaje (50)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Resultado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-bold text-primary">{result}</span>
            <span className="text-muted-foreground">mmHg</span>
          </div>
          <p className="mt-4 text-lg font-medium text-foreground">
            {interpretation}
          </p>
        </CardContent>
      </Card>
    </div>;
}
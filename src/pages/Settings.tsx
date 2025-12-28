import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Switch } from '../components/ui/Switch';
import { Label } from '../components/ui/Label';
import { Select } from '../components/ui/Select';
import { ThemeToggle } from '../components/ThemeToggle';
import { useUserPreferences } from '../lib/hooks/useUserPreferences';
export function Settings() {
  // We can use a local state or context for theme if ThemeToggle doesn't expose it directly
  // For this MVP, we'll reuse the logic from ThemeToggle but presented as a list item
  const [isDark, setIsDark] = useState(true);
  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
  }, []);
  const toggleTheme = (checked: boolean) => {
    setIsDark(checked);
    if (checked) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  };
  return <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
        <p className="text-muted-foreground mt-1">
          Preferencias de la aplicación
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Apariencia</CardTitle>
          <CardDescription>
            Personaliza cómo se ve la aplicación
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="theme-mode">Modo Oscuro</Label>
              <p className="text-sm text-muted-foreground">
                Recomendado para entorno UCI
              </p>
            </div>
            <Switch id="theme-mode" checked={isDark} onCheckedChange={toggleTheme} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Idioma y Región</CardTitle>
          <CardDescription>Formatos de fecha y unidades</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Idioma</Label>
            <Select disabled defaultValue="es">
              <option value="es">Español (Actual)</option>
              <option value="en">Inglés (Próximamente)</option>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Unidades de Presión</Label>
            <Select disabled defaultValue="mmhg">
              <option value="mmhg">mmHg (Actual)</option>
              <option value="kpa">kPa (Próximamente)</option>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Acerca de</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
            <h3 className="font-semibold mb-1">ICU Workflow Assistant</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Versión 1.0.0 (MVP)
            </p>
            <p className="text-sm">
              Herramienta de apoyo para profesionales de cuidados intensivos.
              Facilita el cálculo de scores clínicos y herramientas de uso
              frecuente.
            </p>
          </div>
          <p className="text-xs text-muted-foreground italic text-center">
            Nota: Esta aplicación es una ayuda cognitiva y no reemplaza el
            juicio clínico profesional. Valide siempre los resultados antes de
            tomar decisiones terapéuticas.
          </p>
        </CardContent>
      </Card>
    </div>;
}
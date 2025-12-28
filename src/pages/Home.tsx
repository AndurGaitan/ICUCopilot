import React from 'react';
import { SearchBar } from '../components/SearchBar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Calculator, Activity, Star, Clock, ArrowRight } from 'lucide-react';
import { useUserPreferences } from '../lib/hooks/useUserPreferences';
import { scores } from '../lib/config/scores';
export function Home() {
  const {
    favorites,
    recent
  } = useUserPreferences();
  return <div className="space-y-8 pb-20">
      {/* Hero / Search */}
      <div className="flex flex-col items-center justify-center space-y-6 py-8 md:py-12 text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
          ICU Workflow Assistant
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Herramientas clínicas rápidas para cuidados intensivos.
        </p>
        <div className="w-full max-w-md">
          <SearchBar />
        </div>
      </div>

      {/* Favorites & Recent */}
      {(favorites.length > 0 || recent.length > 0) && <div className="grid gap-6 md:grid-cols-2">
          {favorites.length > 0 && <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500" /> Favoritos
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                {favorites.map(id => {
            const score = scores.find(s => s.id === id);
            if (!score) return null;
            return <Link key={id} to={score.route}>
                      <Button variant="outline" className="w-full justify-between h-auto py-3">
                        <div className="flex flex-col items-start">
                          <span className="font-medium">{score.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {score.shortDescription}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </Link>;
          })}
              </CardContent>
            </Card>}

          {recent.length > 0 && <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" /> Recientes
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                {recent.map(id => {
            const score = scores.find(s => s.id === id);
            if (!score) return null;
            return <Link key={id} to={score.route}>
                      <Button variant="ghost" className="w-full justify-start h-auto py-2 px-2">
                        <span className="text-sm">{score.name}</span>
                      </Button>
                    </Link>;
          })}
              </CardContent>
            </Card>}
        </div>}

      {/* All Scores Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4 px-1">Scores Clínicos</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {scores.map(score => <Link key={score.id} to={score.route} className="block group">
              <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {score.name}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-sm mt-2">
                    {score.shortDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button variant="ghost" size="sm" className="w-full justify-between text-xs h-9 px-0 hover:bg-transparent hover:text-primary">
                    Calcular <ArrowRight className="h-3 w-3 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>)}
        </div>
      </div>
    </div>;
}
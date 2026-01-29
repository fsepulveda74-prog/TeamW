import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

export function AdminComments() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <MessageSquare className="h-6 w-6" />
        Comentarios
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Bandeja de comentarios</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-12 text-muted-foreground">
          Los comentarios de alumnos aparecerán aquí cuando haya planificaciones activas.
        </CardContent>
      </Card>
    </div>
  );
}

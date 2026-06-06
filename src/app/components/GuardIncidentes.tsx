import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Plus, AlertTriangle, FileText } from "lucide-react";
import { toast } from "sonner";

interface Incident {
  id: string;
  type: string;
  description: string;
  user: string;
  priority: "baja" | "media" | "alta";
  timestamp: string;
}

export function GuardIncidentes() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newIncident, setNewIncident] = useState({
    type: "sospecha",
    description: "",
    user: "",
    priority: "media" as "baja" | "media" | "alta",
  });

  useEffect(() => {
    const savedIncidents = localStorage.getItem("guardIncidents");
    if (savedIncidents) {
      setIncidents(JSON.parse(savedIncidents));
    }
  }, []);

  const saveIncidents = (updatedIncidents: Incident[]) => {
    setIncidents(updatedIncidents);
    localStorage.setItem("guardIncidents", JSON.stringify(updatedIncidents));
  };

  const handleSubmit = () => {
    if (!newIncident.description) {
      toast.error("Por favor describe el incidente");
      return;
    }

    const incident: Incident = {
      id: Date.now().toString(),
      ...newIncident,
      timestamp: new Date().toISOString(),
    };

    saveIncidents([incident, ...incidents]);
    toast.success("Incidente registrado");
    setIsDialogOpen(false);
    setNewIncident({
      type: "sospecha",
      description: "",
      user: "",
      priority: "media",
    });
  };

  const incidentTypes = [
    { value: "sospecha", label: "Actividad Sospechosa" },
    { value: "dano", label: "Daño a Propiedad" },
    { value: "robo", label: "Intento de Robo" },
    { value: "acceso", label: "Acceso No Autorizado" },
    { value: "otro", label: "Otro" },
  ];

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString("es-CO", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "alta":
        return "bg-red-100 text-red-700 border-red-300";
      case "media":
        return "bg-orange-100 text-orange-700 border-orange-300";
      case "baja":
        return "bg-blue-100 text-blue-700 border-blue-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary mb-1">Incidentes</h1>
          <p className="text-sm text-muted-foreground">
            Registro de incidentes y reportes
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <Button className="bg-accent hover:bg-accent/90 h-10" onClick={() => setIsDialogOpen(true)}>
            <Plus className="size-5 sm:mr-2" />
            <span className="hidden sm:inline">Nuevo</span>
          </Button>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-lg">Registrar Incidente</DialogTitle>
              <DialogDescription className="text-sm">
                Documenta cualquier irregularidad
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="type" className="text-sm">Tipo de Incidente</Label>
                <Select
                  value={newIncident.type}
                  onValueChange={(value) =>
                    setNewIncident({ ...newIncident, type: value })
                  }
                >
                  <SelectTrigger className="bg-input-background h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {incidentTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="user" className="text-sm">Usuario Involucrado (Opcional)</Label>
                <Input
                  id="user"
                  placeholder="Nombre del usuario"
                  value={newIncident.user}
                  onChange={(e) =>
                    setNewIncident({ ...newIncident, user: e.target.value })
                  }
                  className="bg-input-background h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="priority" className="text-sm">Prioridad</Label>
                <Select
                  value={newIncident.priority}
                  onValueChange={(value: "baja" | "media" | "alta") =>
                    setNewIncident({ ...newIncident, priority: value })
                  }
                >
                  <SelectTrigger className="bg-input-background h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="baja">Baja</SelectItem>
                    <SelectItem value="media">Media</SelectItem>
                    <SelectItem value="alta">Alta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-sm">Descripción del Incidente</Label>
                <Textarea
                  id="description"
                  placeholder="Describe detalladamente lo ocurrido..."
                  value={newIncident.description}
                  onChange={(e) =>
                    setNewIncident({ ...newIncident, description: e.target.value })
                  }
                  className="bg-input-background min-h-24"
                  rows={4}
                />
              </div>
              <div className="flex space-x-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1 h-11"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="bg-accent hover:bg-accent/90 flex-1 h-11"
                >
                  Registrar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">Incidentes Registrados</CardTitle>
          <CardDescription className="text-sm">
            Total: {incidents.length} incidente{incidents.length !== 1 ? "s" : ""}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          {incidents.length === 0 ? (
            <div className="text-center py-10">
              <FileText className="size-14 text-muted-foreground mx-auto mb-3" />
              <h3 className="text-base font-semibold mb-2">Sin incidentes</h3>
              <p className="text-sm text-muted-foreground">
                No hay incidentes registrados
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {incidents.map((incident) => (
                <Card key={incident.id} className="overflow-hidden">
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start space-x-2 flex-1 min-w-0">
                        <AlertTriangle className="size-5 text-accent flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm">
                            {incidentTypes.find((t) => t.value === incident.type)?.label}
                          </p>
                          {incident.user && (
                            <p className="text-xs text-muted-foreground">
                              Usuario: {incident.user}
                            </p>
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${getPriorityColor(
                          incident.priority
                        )}`}
                      >
                        {incident.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {incident.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(incident.timestamp)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-accent/5 border-accent/20">
        <CardContent className="p-4">
          <div className="flex items-start space-x-2.5">
            <div className="size-9 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="size-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1.5">Procedimiento</h3>
              <ul className="text-xs text-muted-foreground space-y-0.5">
                <li>• Documenta todos los detalles relevantes</li>
                <li>• Clasifica correctamente el tipo de incidente</li>
                <li>• Notifica al supervisor si es prioritario</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

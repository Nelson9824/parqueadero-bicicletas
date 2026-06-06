import { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

export function ReportIncident() {
  const [isOpen, setIsOpen] = useState(false);
  const [incident, setIncident] = useState({
    type: "robo",
    description: "",
  });

  const incidentTypes = [
    { value: "robo", label: "Robo o Intento de Robo" },
    { value: "dano", label: "Daño a mi Bicicleta" },
    { value: "perdida", label: "Bicicleta Perdida" },
    { value: "otro", label: "Otro Problema" },
  ];

  const handleSubmit = () => {
    if (!incident.description) {
      toast.error("Por favor describe el incidente");
      return;
    }

    const newIncident = {
      ...incident,
      timestamp: new Date().toISOString(),
      status: "pendiente",
    };

    const existingIncidents = localStorage.getItem("userIncidents");
    const incidents = existingIncidents ? JSON.parse(existingIncidents) : [];
    incidents.push(newIncident);
    localStorage.setItem("userIncidents", JSON.stringify(incidents));

    toast.success("Incidente reportado. Un guardia lo revisará pronto.");
    setIsOpen(false);
    setIncident({ type: "robo", description: "" });
  };

  return (
    <>
      <Button
        variant="outline"
        className="border-red-300 text-red-700 hover:bg-red-50 h-10"
        onClick={() => setIsOpen(true)}
      >
        <AlertTriangle className="size-4 sm:mr-2" />
        <span className="hidden sm:inline">Reportar Incidente</span>
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg">Reportar Incidente</DialogTitle>
          <DialogDescription className="text-sm">
            Describe el problema que experimentaste
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="type" className="text-sm">
              Tipo de Incidente
            </Label>
            <Select
              value={incident.type}
              onValueChange={(value) =>
                setIncident({ ...incident, type: value })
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
            <Label htmlFor="description" className="text-sm">
              Descripción del Incidente
            </Label>
            <Textarea
              id="description"
              placeholder="Describe lo que sucedió, cuándo y dónde..."
              value={incident.description}
              onChange={(e) =>
                setIncident({ ...incident, description: e.target.value })
              }
              className="bg-input-background min-h-32"
              rows={5}
            />
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-xs text-amber-800">
              <strong>Importante:</strong> Este reporte será enviado al personal de
              seguridad. Si es una emergencia, contacta directamente a la guardia
              del parqueadero.
            </p>
          </div>
          <div className="flex space-x-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1 h-11"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-red-600 hover:bg-red-700 text-white flex-1 h-11"
            >
              Enviar Reporte
            </Button>
          </div>
        </div>
      </DialogContent>
      </Dialog>
    </>
  );
}

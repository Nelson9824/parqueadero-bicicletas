import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Input } from "./ui/input";
import { Settings, Save, Bell, Lock, Database, Mail } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export function AdminConfiguracion() {
  const [settings, setSettings] = useState({
    notificationsEnabled: true,
    emailAlerts: false,
    autoApproval: false,
    maintenanceMode: false,
    maxBikesPerUser: "3",
    sessionTimeout: "30",
  });

  const handleSave = () => {
    toast.success("Configuración guardada correctamente");
  };

  const configSections = [
    {
      title: "Notificaciones",
      icon: Bell,
      settings: [
        {
          key: "notificationsEnabled",
          label: "Notificaciones del Sistema",
          description: "Activa las notificaciones en tiempo real",
        },
        {
          key: "emailAlerts",
          label: "Alertas por Email",
          description: "Enviar alertas importantes por correo",
        },
      ],
    },
    {
      title: "Seguridad",
      icon: Lock,
      settings: [
        {
          key: "autoApproval",
          label: "Aprobación Automática",
          description: "Aprobar nuevos usuarios automáticamente",
        },
      ],
    },
    {
      title: "Sistema",
      icon: Database,
      settings: [
        {
          key: "maintenanceMode",
          label: "Modo Mantenimiento",
          description: "Bloquear acceso para mantenimiento",
        },
      ],
    },
  ];

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Configuración</h1>
        <p className="text-sm text-muted-foreground">
          Ajustes y configuración del sistema
        </p>
      </div>

      {configSections.map((section, index) => (
        <Card key={index}>
          <CardHeader className="p-4">
            <CardTitle className="text-lg flex items-center space-x-2">
              <section.icon className="size-5 text-accent" />
              <span>{section.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-4">
            {section.settings.map((setting) => (
              <div
                key={setting.key}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
              >
                <div className="flex-1 min-w-0">
                  <Label htmlFor={setting.key} className="text-sm font-medium cursor-pointer">
                    {setting.label}
                  </Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {setting.description}
                  </p>
                </div>
                <Switch
                  id={setting.key}
                  checked={settings[setting.key as keyof typeof settings] === true}
                  onCheckedChange={(checked) =>
                    setSettings({ ...settings, [setting.key]: checked })
                  }
                  className="flex-shrink-0 ml-3"
                />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg flex items-center space-x-2">
            <Settings className="size-5 text-accent" />
            <span>Límites y Restricciones</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="maxBikes" className="text-sm">
              Máximo de Bicicletas por Usuario
            </Label>
            <Input
              id="maxBikes"
              type="number"
              value={settings.maxBikesPerUser}
              onChange={(e) =>
                setSettings({ ...settings, maxBikesPerUser: e.target.value })
              }
              className="bg-input-background h-11"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="timeout" className="text-sm">
              Tiempo de Sesión (minutos)
            </Label>
            <Input
              id="timeout"
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) =>
                setSettings({ ...settings, sessionTimeout: e.target.value })
              }
              className="bg-input-background h-11"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg flex items-center space-x-2">
            <Mail className="size-5 text-accent" />
            <span>Contacto del Administrador</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="adminEmail" className="text-sm">
              Email del Administrador
            </Label>
            <Input
              id="adminEmail"
              type="email"
              placeholder="admin@universidad.edu"
              className="bg-input-background h-11"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="supportEmail" className="text-sm">
              Email de Soporte
            </Label>
            <Input
              id="supportEmail"
              type="email"
              placeholder="soporte@universidad.edu"
              className="bg-input-background h-11"
            />
          </div>
        </CardContent>
      </Card>

      <Button
        onClick={handleSave}
        className="w-full bg-accent hover:bg-accent/90 h-12 text-base"
      >
        <Save className="size-5 mr-2" />
        Guardar Configuración
      </Button>
    </div>
  );
}

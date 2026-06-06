import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { AlertTriangle, Clock, CheckCircle, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface Alert {
  id: string;
  type: "warning" | "danger" | "info";
  message: string;
  user: string;
  timestamp: string;
  resolved: boolean;
}

export function GuardAlertas() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "warning",
      message: "Intento de acceso con QR inválido",
      user: "Usuario Desconocido",
      timestamp: new Date().toISOString(),
      resolved: false,
    },
    {
      id: "2",
      type: "danger",
      message: "Bicicleta reportada como robada detectada",
      user: "María González",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      resolved: false,
    },
    {
      id: "3",
      type: "info",
      message: "Múltiples intentos de salida sin entrada",
      user: "Carlos Rodríguez",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      resolved: true,
    },
  ]);

  const handleResolveAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, resolved: true } : alert
      )
    );
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) {
      return `Hace ${hours}h`;
    } else if (minutes > 0) {
      return `Hace ${minutes}min`;
    } else {
      return "Ahora";
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case "danger":
        return "border-red-500 bg-red-50";
      case "warning":
        return "border-orange-500 bg-orange-50";
      case "info":
        return "border-blue-500 bg-blue-50";
      default:
        return "border-gray-500 bg-gray-50";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "danger":
        return <XCircle className="size-5 text-red-600" />;
      case "warning":
        return <AlertTriangle className="size-5 text-orange-600" />;
      case "info":
        return <Clock className="size-5 text-blue-600" />;
      default:
        return <AlertTriangle className="size-5" />;
    }
  };

  const activeAlerts = alerts.filter((a) => !a.resolved);
  const resolvedAlerts = alerts.filter((a) => a.resolved);

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary mb-1">Alertas</h1>
          <p className="text-sm text-muted-foreground">
            Notificaciones y alertas del sistema
          </p>
        </div>
        {activeAlerts.length > 0 && (
          <Badge variant="destructive" className="text-base px-3 py-1">
            {activeAlerts.length}
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Activas</p>
              <p className="text-2xl font-bold text-red-600">{activeAlerts.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Resueltas</p>
              <p className="text-2xl font-bold text-green-600">{resolvedAlerts.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {activeAlerts.length > 0 && (
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-lg flex items-center space-x-2">
              <AlertTriangle className="size-5 text-red-600" />
              <span>Alertas Activas</span>
            </CardTitle>
            <CardDescription className="text-sm">Requieren atención inmediata</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-2">
            {activeAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border-l-4 ${getAlertColor(alert.type)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start space-x-2 flex-1 min-w-0">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Usuario: {alert.user}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground flex-shrink-0 ml-2">
                    {formatTime(alert.timestamp)}
                  </span>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleResolveAlert(alert.id)}
                  className="w-full h-8 text-xs bg-primary hover:bg-primary/90"
                >
                  <CheckCircle className="size-3 mr-1" />
                  Marcar como Resuelta
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {resolvedAlerts.length > 0 && (
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-lg flex items-center space-x-2">
              <CheckCircle className="size-5 text-green-600" />
              <span>Alertas Resueltas</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-2">
            {resolvedAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-3 rounded-lg bg-muted/50 opacity-75"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2 flex-1 min-w-0">
                    <CheckCircle className="size-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-through">{alert.message}</p>
                      <p className="text-xs text-muted-foreground">
                        Usuario: {alert.user}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground flex-shrink-0 ml-2">
                    {formatTime(alert.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {activeAlerts.length === 0 && resolvedAlerts.length === 0 && (
        <Card>
          <CardContent className="text-center py-10">
            <CheckCircle className="size-14 text-green-500 mx-auto mb-3" />
            <h3 className="text-base font-semibold mb-2">Sin alertas</h3>
            <p className="text-sm text-muted-foreground">
              Todo funcionando correctamente
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

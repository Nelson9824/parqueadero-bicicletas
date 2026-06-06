import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Bike, Clock, CheckCircle, AlertCircle } from "lucide-react";

export function Dashboard() {
  const stats = [
    {
      title: "Bicicletas Registradas",
      value: "3",
      icon: Bike,
      color: "text-accent",
    },
    {
      title: "En el Parqueadero",
      value: "1",
      icon: CheckCircle,
      color: "text-secondary",
    },
    {
      title: "Último Acceso",
      value: "Hace 2 horas",
      icon: Clock,
      color: "text-primary",
    },
    {
      title: "Estado",
      value: "Activo",
      icon: AlertCircle,
      color: "text-green-600",
    },
  ];

  const recentActivity = [
    { action: "Entrada", bike: "Bicicleta de Montaña", time: "Hace 2 horas", date: "25/04/2026" },
    { action: "Salida", bike: "Bicicleta de Ruta", time: "Hace 5 horas", date: "25/04/2026" },
    { action: "Entrada", bike: "Bicicleta Urbana", time: "Hace 1 día", date: "24/04/2026" },
    { action: "Salida", bike: "Bicicleta Urbana", time: "Hace 1 día", date: "24/04/2026" },
  ];

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Panel de Control</h1>
        <p className="text-sm text-muted-foreground">
          Bienvenido al sistema de parqueadero
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4">
              <div className="flex-1">
                <CardTitle className="text-xs font-medium text-muted-foreground mb-1">
                  {stat.title}
                </CardTitle>
                <div className="text-xl font-bold">{stat.value}</div>
              </div>
              <stat.icon className={`size-8 ${stat.color} flex-shrink-0`} />
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div
                    className={`size-10 flex-shrink-0 rounded-full flex items-center justify-center ${
                      activity.action === "Entrada"
                        ? "bg-secondary/20 text-secondary"
                        : "bg-accent/20 text-accent"
                    }`}
                  >
                    {activity.action === "Entrada" ? (
                      <CheckCircle className="size-5" />
                    ) : (
                      <Clock className="size-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground truncate">{activity.bike}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-xs font-medium">{activity.time}</p>
                  <p className="text-xs text-muted-foreground">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

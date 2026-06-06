import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Users, Bike, AlertTriangle, TrendingUp, Activity } from "lucide-react";

export function AdminDashboard() {
  const stats = [
    {
      title: "Usuarios Activos",
      value: "248",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Bicicletas Registradas",
      value: "512",
      change: "+8%",
      icon: Bike,
      color: "text-secondary",
    },
    {
      title: "En Parqueadero",
      value: "127",
      change: "+5%",
      icon: Activity,
      color: "text-green-600",
    },
    {
      title: "Incidentes Hoy",
      value: "3",
      change: "-50%",
      icon: AlertTriangle,
      color: "text-accent",
    },
  ];

  const recentActivity = [
    { action: "Nuevo usuario registrado", user: "Ana Martínez", time: "Hace 5 min" },
    { action: "Incidente reportado", user: "Guardia 1", time: "Hace 15 min" },
    { action: "Bicicleta registrada", user: "Pedro López", time: "Hace 23 min" },
    { action: "Acceso validado", user: "María García", time: "Hace 35 min" },
    { action: "Reporte generado", user: "Admin", time: "Hace 1 hora" },
  ];

  const topUsers = [
    { name: "Juan Pérez", visits: 45, bikes: 2 },
    { name: "María García", visits: 38, bikes: 1 },
    { name: "Carlos Rodríguez", visits: 32, bikes: 3 },
    { name: "Ana Martínez", visits: 28, bikes: 1 },
  ];

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Vista general del sistema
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
                <div className="flex items-baseline space-x-2">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <span className="text-xs font-semibold text-green-600">
                    {stat.change}
                  </span>
                </div>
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
          <div className="space-y-2">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2.5 bg-muted/50 rounded-lg"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.user}</p>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg flex items-center justify-between">
            <span>Usuarios Frecuentes</span>
            <TrendingUp className="size-5 text-accent" />
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-2">
            {topUsers.map((user, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2.5 rounded-lg border"
              >
                <div className="flex items-center space-x-3">
                  <div className="size-8 rounded-full bg-accent text-white flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{user.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {user.bikes} bicicleta{user.bikes !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-secondary">{user.visits}</p>
                  <p className="text-xs text-muted-foreground">visitas</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

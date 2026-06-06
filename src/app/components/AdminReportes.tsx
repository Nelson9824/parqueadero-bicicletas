import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Download, FileText, TrendingUp, Calendar, PieChart } from "lucide-react";
import { toast } from "sonner";

export function AdminReportes() {
  const handleGenerateReport = (type: string) => {
    toast.success(`Generando reporte de ${type}...`);
  };

  const reportTypes = [
    {
      title: "Reporte de Usuarios",
      description: "Actividad y estadísticas de usuarios",
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Reporte de Accesos",
      description: "Entradas y salidas del parqueadero",
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      title: "Reporte de Incidentes",
      description: "Incidentes y alertas reportadas",
      icon: PieChart,
      color: "text-red-600",
    },
    {
      title: "Reporte Mensual",
      description: "Resumen completo del mes",
      icon: Calendar,
      color: "text-accent",
    },
  ];

  const recentReports = [
    {
      name: "Reporte_Mensual_Abril_2026.pdf",
      date: "25/04/2026",
      size: "2.4 MB",
    },
    {
      name: "Incidentes_Semana_17.pdf",
      date: "22/04/2026",
      size: "856 KB",
    },
    {
      name: "Usuarios_Activos_Q1.pdf",
      date: "15/04/2026",
      size: "1.2 MB",
    },
  ];

  const stats = [
    { label: "Reportes Generados", value: "127", period: "Este mes" },
    { label: "Incidentes Documentados", value: "23", period: "Este mes" },
    { label: "Promedio Diario", value: "4.2", period: "Reportes/día" },
  ];

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Reportes</h1>
        <p className="text-sm text-muted-foreground">
          Genera y descarga reportes del sistema
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-3">
              <div className="text-center">
                <p className="text-xl font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{stat.period}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">Generar Nuevo Reporte</CardTitle>
          <CardDescription className="text-sm">
            Selecciona el tipo de reporte a generar
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-2">
          {reportTypes.map((report, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="size-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <report.icon className={`size-5 ${report.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{report.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {report.description}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleGenerateReport(report.title)}
                    className="bg-accent hover:bg-accent/90 flex-shrink-0 ml-2 h-9"
                  >
                    <Download className="size-4 sm:mr-1" />
                    <span className="hidden sm:inline text-xs">Generar</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">Reportes Recientes</CardTitle>
          <CardDescription className="text-sm">
            Últimos reportes generados
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-2">
            {recentReports.map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <FileText className="size-5 text-accent flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{report.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {report.date} • {report.size}
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="flex-shrink-0 ml-2 h-8 w-8 p-0"
                >
                  <Download className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

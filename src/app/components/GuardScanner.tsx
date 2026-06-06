import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { QrCode, CheckCircle, XCircle, AlertTriangle, User, Bike } from "lucide-react";
import { toast } from "sonner";

interface ScanResult {
  success: boolean;
  userName: string;
  bikeName: string;
  action: "entrada" | "salida";
  timestamp: string;
}

export function GuardScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [recentScans, setRecentScans] = useState<ScanResult[]>([]);

  useEffect(() => {
    const savedScans = localStorage.getItem("guardScans");
    if (savedScans) {
      setRecentScans(JSON.parse(savedScans));
    }
  }, []);

  const saveScan = (scan: ScanResult) => {
    const updatedScans = [scan, ...recentScans].slice(0, 10);
    setRecentScans(updatedScans);
    localStorage.setItem("guardScans", JSON.stringify(updatedScans));
  };

  const handleScan = () => {
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      const mockResult: ScanResult = {
        success: Math.random() > 0.2,
        userName: "Juan Pérez",
        bikeName: "Trek Marlin 7",
        action: Math.random() > 0.5 ? "entrada" : "salida",
        timestamp: new Date().toISOString(),
      };

      setScanResult(mockResult);
      saveScan(mockResult);

      if (mockResult.success) {
        toast.success(`${mockResult.action === "entrada" ? "Entrada" : "Salida"} autorizada`);
      } else {
        toast.error("Acceso denegado");
      }

      setIsScanning(false);
      setTimeout(() => setScanResult(null), 4000);
    }, 2000);
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Scanner de Validación</h1>
        <p className="text-sm text-muted-foreground">
          Escanea el código QR del estudiante
        </p>
      </div>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">Validar Acceso</CardTitle>
          <CardDescription className="text-sm">
            Posiciona el código QR frente a la cámara
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-4">
          <div
            className={`relative aspect-square w-full rounded-xl border-4 overflow-hidden transition-all ${
              isScanning
                ? "border-accent animate-pulse"
                : scanResult?.success
                ? "border-green-500"
                : scanResult && !scanResult.success
                ? "border-red-500"
                : "border-primary/30"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 flex items-center justify-center">
              {isScanning ? (
                <div className="text-center">
                  <QrCode className="size-20 text-accent mx-auto mb-4 animate-bounce" />
                  <p className="font-medium text-base">Escaneando...</p>
                </div>
              ) : scanResult ? (
                <div className="text-center px-4">
                  {scanResult.success ? (
                    <>
                      <CheckCircle className="size-20 text-green-500 mx-auto mb-3" />
                      <p className="font-semibold text-lg text-green-600 mb-2">Acceso Autorizado</p>
                      <div className="bg-white/90 rounded-lg p-3 space-y-1">
                        <div className="flex items-center justify-center space-x-2">
                          <User className="size-4 text-primary" />
                          <p className="text-sm font-medium">{scanResult.userName}</p>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                          <Bike className="size-4 text-secondary" />
                          <p className="text-xs text-muted-foreground">{scanResult.bikeName}</p>
                        </div>
                        <p className="text-xs font-semibold text-accent uppercase">
                          {scanResult.action}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="size-20 text-red-500 mx-auto mb-3" />
                      <p className="font-semibold text-lg text-red-600 mb-2">Acceso Denegado</p>
                      <p className="text-sm text-muted-foreground">Usuario no autorizado</p>
                    </>
                  )}
                </div>
              ) : (
                <div className="text-center">
                  <QrCode className="size-20 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">
                    Listo para escanear
                  </p>
                </div>
              )}
            </div>
            {!isScanning && !scanResult && (
              <>
                <div className="absolute top-8 left-8 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-lg" />
                <div className="absolute top-8 right-8 w-16 h-16 border-t-4 border-r-4 border-primary rounded-tr-lg" />
                <div className="absolute bottom-8 left-8 w-16 h-16 border-b-4 border-l-4 border-primary rounded-bl-lg" />
                <div className="absolute bottom-8 right-8 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-lg" />
              </>
            )}
          </div>

          <Button
            onClick={handleScan}
            disabled={isScanning}
            className="w-full bg-accent hover:bg-accent/90 h-12 text-base"
          >
            <QrCode className="size-5 mr-2" />
            {isScanning ? "Escaneando..." : "Escanear Código QR"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">Escaneos Recientes</CardTitle>
          <CardDescription className="text-sm">Últimas validaciones realizadas</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-2">
            {recentScans.length === 0 ? (
              <div className="text-center py-6">
                <QrCode className="size-10 text-muted-foreground mx-auto mb-2" />
                <p className="text-xs text-muted-foreground">No hay escaneos recientes</p>
              </div>
            ) : (
              recentScans.map((scan, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    scan.success
                      ? "bg-green-50 border-l-4 border-green-500"
                      : "bg-red-50 border-l-4 border-red-500"
                  }`}
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div
                      className={`size-9 flex-shrink-0 rounded-full flex items-center justify-center ${
                        scan.success ? "bg-green-100" : "bg-red-100"
                      }`}
                    >
                      {scan.success ? (
                        <CheckCircle className="size-5 text-green-600" />
                      ) : (
                        <XCircle className="size-5 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{scan.userName}</p>
                      <p className="text-xs text-muted-foreground truncate">{scan.bikeName}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <p className="text-xs font-semibold text-accent uppercase">{scan.action}</p>
                    <p className="text-[10px] text-muted-foreground">{formatTime(scan.timestamp)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-accent/5 border-accent/20">
        <CardContent className="p-4">
          <div className="flex items-start space-x-2.5">
            <div className="size-9 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="size-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1.5">Importante</h3>
              <ul className="text-xs text-muted-foreground space-y-0.5">
                <li>• Verifica la identidad del estudiante</li>
                <li>• Confirma que la bicicleta coincida</li>
                <li>• Reporta cualquier irregularidad</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

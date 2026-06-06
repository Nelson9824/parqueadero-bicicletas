import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { QrCode, CheckCircle, XCircle, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface AccessRecord {
  id: string;
  bikeId: string;
  bikeName: string;
  type: "entrada" | "salida";
  timestamp: string;
}

export function QRScanner() {
  const [bikes, setBikes] = useState<any[]>([]);
  const [selectedBike, setSelectedBike] = useState<string>("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<"success" | "error" | null>(null);
  const [accessRecords, setAccessRecords] = useState<AccessRecord[]>([]);
  const [lastAction, setLastAction] = useState<"entrada" | "salida" | null>(null);

  useEffect(() => {
    const savedBikes = localStorage.getItem("bikes");
    if (savedBikes) {
      setBikes(JSON.parse(savedBikes));
    }
    const savedRecords = localStorage.getItem("accessRecords");
    if (savedRecords) {
      setAccessRecords(JSON.parse(savedRecords));
    }
  }, []);

  const saveAccessRecord = (record: AccessRecord) => {
    const updatedRecords = [record, ...accessRecords];
    setAccessRecords(updatedRecords);
    localStorage.setItem("accessRecords", JSON.stringify(updatedRecords));
  };

  const handleScan = (action: "entrada" | "salida") => {
    if (!selectedBike) {
      toast.error("Por favor selecciona una bicicleta");
      return;
    }

    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      const bike = bikes.find((b) => b.id === selectedBike);
      if (bike) {
        const record: AccessRecord = {
          id: Date.now().toString(),
          bikeId: bike.id,
          bikeName: `${bike.marca} ${bike.modelo}`,
          type: action,
          timestamp: new Date().toISOString(),
        };

        saveAccessRecord(record);
        setScanResult("success");
        setLastAction(action);
        toast.success(
          action === "entrada"
            ? "¡Entrada registrada exitosamente!"
            : "¡Salida registrada exitosamente!"
        );
      } else {
        setScanResult("error");
        toast.error("Error al procesar el código QR");
      }

      setIsScanning(false);
      setTimeout(() => {
        setScanResult(null);
        setLastAction(null);
      }, 3000);
    }, 2000);
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString("es-CO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Scanner QR</h1>
        <p className="text-sm text-muted-foreground">
          Registra entrada o salida
        </p>
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-lg">Escanear Código</CardTitle>
            <CardDescription className="text-sm">
              Selecciona tu bicicleta
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Bicicleta</label>
              <Select value={selectedBike} onValueChange={setSelectedBike}>
                <SelectTrigger className="bg-input-background h-11">
                  <SelectValue placeholder="Elige una bicicleta" />
                </SelectTrigger>
                <SelectContent>
                  {bikes.map((bike) => (
                    <SelectItem key={bike.id} value={bike.id}>
                      {bike.marca} {bike.modelo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div
              className={`relative aspect-square w-full rounded-xl border-4 overflow-hidden transition-all ${
                isScanning
                  ? "border-accent animate-pulse"
                  : scanResult === "success"
                  ? "border-green-500"
                  : scanResult === "error"
                  ? "border-red-500"
                  : "border-primary/30"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 flex items-center justify-center">
                {isScanning ? (
                  <div className="text-center">
                    <QrCode className="size-24 text-accent mx-auto mb-4 animate-bounce" />
                    <p className="font-medium text-lg">Escaneando...</p>
                  </div>
                ) : scanResult === "success" ? (
                  <div className="text-center">
                    <CheckCircle className="size-24 text-green-500 mx-auto mb-4" />
                    <p className="font-medium text-lg text-green-600">
                      {lastAction === "entrada" ? "Entrada" : "Salida"} Registrada
                    </p>
                  </div>
                ) : scanResult === "error" ? (
                  <div className="text-center">
                    <XCircle className="size-24 text-red-500 mx-auto mb-4" />
                    <p className="font-medium text-lg text-red-600">Error</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <QrCode className="size-24 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Posiciona el código QR aquí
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

            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => handleScan("entrada")}
                disabled={isScanning || !selectedBike}
                className="bg-secondary hover:bg-secondary/90 h-12 text-base"
              >
                <ArrowRight className="size-5 mr-2" />
                Entrada
              </Button>
              <Button
                onClick={() => handleScan("salida")}
                disabled={isScanning || !selectedBike}
                className="bg-accent hover:bg-accent/90 h-12 text-base"
              >
                <ArrowLeft className="size-5 mr-2" />
                Salida
              </Button>
            </div>

            {bikes.length === 0 && (
              <div className="bg-muted/50 p-3 rounded-lg text-center">
                <p className="text-xs text-muted-foreground">
                  No tienes bicicletas. Ve a la sección de Bicicletas.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-lg">Historial de Acceso</CardTitle>
            <CardDescription className="text-sm">Últimos registros</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {accessRecords.length === 0 ? (
                <div className="text-center py-6">
                  <Clock className="size-10 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">
                    No hay registros
                  </p>
                </div>
              ) : (
                accessRecords.map((record) => (
                  <div
                    key={record.id}
                    className={`flex items-center justify-between p-2.5 rounded-lg ${
                      record.type === "entrada"
                        ? "bg-secondary/10 border-l-4 border-secondary"
                        : "bg-accent/10 border-l-4 border-accent"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 flex-1 min-w-0">
                      <div
                        className={`size-9 flex-shrink-0 rounded-full flex items-center justify-center ${
                          record.type === "entrada"
                            ? "bg-secondary/20"
                            : "bg-accent/20"
                        }`}
                      >
                        {record.type === "entrada" ? (
                          <ArrowRight
                            className={`size-4 ${
                              record.type === "entrada"
                                ? "text-secondary"
                                : "text-accent"
                            }`}
                          />
                        ) : (
                          <ArrowLeft
                            className={`size-4 ${
                              record.type === "entrada"
                                ? "text-secondary"
                                : "text-accent"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm capitalize">{record.type}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {record.bikeName}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-2">
                      <p className="text-[10px] text-muted-foreground">
                        {formatDate(record.timestamp)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-start space-x-2.5">
            <div className="size-9 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <QrCode className="size-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1.5">Instrucciones</h3>
              <ul className="text-xs text-muted-foreground space-y-0.5">
                <li>• Selecciona tu bicicleta</li>
                <li>• Posiciona el código QR</li>
                <li>• Presiona Entrada o Salida</li>
                <li>• Espera confirmación</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

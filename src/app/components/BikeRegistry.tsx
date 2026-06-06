import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, Bike, Trash2, Edit, QrCode } from "lucide-react";
import { toast } from "sonner";
import { ReportIncident } from "./ReportIncident";

interface BikeData {
  id: string;
  marca: string;
  modelo: string;
  color: string;
  tipo: string;
  serial: string;
  foto: string | null;
}

export function BikeRegistry() {
  const [bikes, setBikes] = useState<BikeData[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBike, setEditingBike] = useState<BikeData | null>(null);
  const [newBike, setNewBike] = useState<BikeData>({
    id: "",
    marca: "",
    modelo: "",
    color: "",
    tipo: "montana",
    serial: "",
    foto: null,
  });

  useEffect(() => {
    const savedBikes = localStorage.getItem("bikes");
    if (savedBikes) {
      setBikes(JSON.parse(savedBikes));
    }
  }, []);

  const saveBikes = (updatedBikes: BikeData[]) => {
    setBikes(updatedBikes);
    localStorage.setItem("bikes", JSON.stringify(updatedBikes));
  };

  const handleAddBike = () => {
    const bikeToSave = {
      ...newBike,
      id: editingBike?.id || Date.now().toString(),
    };

    if (editingBike) {
      const updatedBikes = bikes.map((bike) =>
        bike.id === editingBike.id ? bikeToSave : bike
      );
      saveBikes(updatedBikes);
      toast.success("Bicicleta actualizada correctamente");
    } else {
      saveBikes([...bikes, bikeToSave]);
      toast.success("Bicicleta registrada correctamente");
    }

    resetForm();
  };

  const handleDeleteBike = (id: string) => {
    const updatedBikes = bikes.filter((bike) => bike.id !== id);
    saveBikes(updatedBikes);
    toast.success("Bicicleta eliminada");
  };

  const handleEditBike = (bike: BikeData) => {
    setEditingBike(bike);
    setNewBike(bike);
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setNewBike({
      id: "",
      marca: "",
      modelo: "",
      color: "",
      tipo: "montana",
      serial: "",
      foto: null,
    });
    setEditingBike(null);
    setIsDialogOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewBike((prev) => ({ ...prev, foto: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const bikeTypes = [
    { value: "montana", label: "Montaña" },
    { value: "ruta", label: "Ruta" },
    { value: "urbana", label: "Urbana" },
    { value: "electrica", label: "Eléctrica" },
    { value: "bmx", label: "BMX" },
  ];

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="flex flex-col gap-2">
        <div>
          <h1 className="text-2xl font-bold text-primary mb-1">Mis Bicicletas</h1>
          <p className="text-sm text-muted-foreground">Gestiona tu registro</p>
        </div>
        <div className="flex items-center gap-2">
          <ReportIncident />
          <Button className="bg-accent hover:bg-accent/90 h-10" onClick={() => setIsDialogOpen(true)}>
            <Plus className="size-5 mr-2" />
            Agregar
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-lg">
                {editingBike ? "Editar Bicicleta" : "Registrar Bicicleta"}
              </DialogTitle>
              <DialogDescription className="text-sm">
                Completa la información
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="marca" className="text-sm">Marca</Label>
                  <Input
                    id="marca"
                    placeholder="Trek, Giant, Specialized..."
                    value={newBike.marca}
                    onChange={(e) =>
                      setNewBike({ ...newBike, marca: e.target.value })
                    }
                    className="bg-input-background h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="modelo" className="text-sm">Modelo</Label>
                  <Input
                    id="modelo"
                    placeholder="X-Caliber 8"
                    value={newBike.modelo}
                    onChange={(e) =>
                      setNewBike({ ...newBike, modelo: e.target.value })
                    }
                    className="bg-input-background h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="color" className="text-sm">Color</Label>
                  <Input
                    id="color"
                    placeholder="Azul, Rojo, Negro..."
                    value={newBike.color}
                    onChange={(e) =>
                      setNewBike({ ...newBike, color: e.target.value })
                    }
                    className="bg-input-background h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="tipo" className="text-sm">Tipo de Bicicleta</Label>
                  <Select
                    value={newBike.tipo}
                    onValueChange={(value) =>
                      setNewBike({ ...newBike, tipo: value })
                    }
                  >
                    <SelectTrigger className="bg-input-background h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {bikeTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="serial" className="text-sm">Número de Serie</Label>
                  <Input
                    id="serial"
                    placeholder="ABC123456789"
                    value={newBike.serial}
                    onChange={(e) =>
                      setNewBike({ ...newBike, serial: e.target.value })
                    }
                    className="bg-input-background h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="foto" className="text-sm">Foto de la Bicicleta</Label>
                  <Input
                    id="foto"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="bg-input-background h-11"
                  />
                  {newBike.foto && (
                    <img
                      src={newBike.foto}
                      alt="Preview"
                      className="mt-2 max-w-full h-40 object-cover rounded border"
                    />
                  )}
                </div>
              </div>
              <div className="flex space-x-2 pt-2">
                <Button variant="outline" onClick={resetForm} className="flex-1 h-11">
                  Cancelar
                </Button>
                <Button
                  onClick={handleAddBike}
                  className="bg-accent hover:bg-accent/90 flex-1 h-11"
                >
                  {editingBike ? "Actualizar" : "Registrar"}
                </Button>
              </div>
            </div>
          </DialogContent>
          </Dialog>
        </div>
      </div>


      {bikes.length === 0 ? (
        <Card className="text-center py-10">
          <CardContent className="p-6">
            <Bike className="size-14 mx-auto text-muted-foreground mb-3" />
            <h3 className="text-base font-semibold mb-2">No tienes bicicletas</h3>
            <p className="text-sm text-muted-foreground">
              Agrega tu primera bicicleta
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {bikes.map((bike) => (
            <Card key={bike.id} className="overflow-hidden">
              <div className="flex">
                {bike.foto && (
                  <div className="w-24 h-24 flex-shrink-0">
                    <img
                      src={bike.foto}
                      alt={bike.modelo}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 p-3 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base truncate">{bike.marca}</h3>
                      <p className="text-sm text-muted-foreground truncate">{bike.modelo}</p>
                    </div>
                    <div className="flex space-x-1 flex-shrink-0 ml-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditBike(bike)}
                        className="h-8 w-8 p-0"
                      >
                        <Edit className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBike(bike.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-0.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tipo:</span>
                      <span className="font-medium">
                        {bikeTypes.find((t) => t.value === bike.tipo)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Color:</span>
                      <span className="font-medium">{bike.color}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Serie:</span>
                      <span className="font-medium font-mono text-[10px] truncate max-w-[150px]">
                        {bike.serial}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

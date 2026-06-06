import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Upload, Save, User, FileCheck } from "lucide-react";
import { toast } from "sonner";

interface UserData {
  nombre: string;
  apellido: string;
  identificacion: string;
  email: string;
  telefono: string;
  programa: string;
  comprobanteEstudiante: string | null;
}

export function UserProfile() {
  const [userData, setUserData] = useState<UserData>({
    nombre: "",
    apellido: "",
    identificacion: "",
    email: localStorage.getItem("userEmail") || "",
    telefono: "",
    programa: "",
    comprobanteEstudiante: null,
  });

  useEffect(() => {
    const savedData = localStorage.getItem("userData");
    if (savedData) {
      setUserData(JSON.parse(savedData));
    }
  }, []);

  const handleInputChange = (field: keyof UserData, value: string) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData((prev) => ({
          ...prev,
          comprobanteEstudiante: reader.result as string,
        }));
        toast.success("Comprobante cargado exitosamente");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    localStorage.setItem("userData", JSON.stringify(userData));
    toast.success("Perfil actualizado correctamente");
  };

  const initials = `${userData.nombre.charAt(0)}${userData.apellido.charAt(0)}`.toUpperCase();

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Mi Perfil</h1>
        <p className="text-sm text-muted-foreground">
          Administra tu información personal
        </p>
      </div>

      <div className="space-y-4">
        <Card>
          <CardContent className="flex items-center space-x-4 p-4">
            <Avatar className="size-20 bg-accent flex-shrink-0">
              <AvatarFallback className="text-2xl text-white">
                {initials || <User className="size-10" />}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-lg truncate">
                {userData.nombre} {userData.apellido}
              </p>
              <p className="text-sm text-muted-foreground truncate">{userData.email}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-lg">Información Personal</CardTitle>
            <CardDescription className="text-sm">
              Actualiza tus datos personales
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-3">
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="nombre" className="text-sm">Nombre</Label>
                <Input
                  id="nombre"
                  placeholder="Juan"
                  value={userData.nombre}
                  onChange={(e) => handleInputChange("nombre", e.target.value)}
                  className="bg-input-background h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="apellido" className="text-sm">Apellido</Label>
                <Input
                  id="apellido"
                  placeholder="Pérez"
                  value={userData.apellido}
                  onChange={(e) => handleInputChange("apellido", e.target.value)}
                  className="bg-input-background h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="identificacion" className="text-sm">Identificación</Label>
                <Input
                  id="identificacion"
                  placeholder="1234567890"
                  value={userData.identificacion}
                  onChange={(e) => handleInputChange("identificacion", e.target.value)}
                  className="bg-input-background h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="telefono" className="text-sm">Teléfono</Label>
                <Input
                  id="telefono"
                  placeholder="+57 300 123 4567"
                  value={userData.telefono}
                  onChange={(e) => handleInputChange("telefono", e.target.value)}
                  className="bg-input-background h-11"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="programa" className="text-sm">Programa Académico</Label>
                <Input
                  id="programa"
                  placeholder="Ingeniería de Sistemas"
                  value={userData.programa}
                  onChange={(e) => handleInputChange("programa", e.target.value)}
                  className="bg-input-background h-11"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">Comprobante de Estudiante</CardTitle>
          <CardDescription className="text-sm">
            Sube tu carné o certificado
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-3">
          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-accent transition-colors active:bg-muted/50">
            <input
              type="file"
              id="comprobante"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label
              htmlFor="comprobante"
              className="cursor-pointer flex flex-col items-center space-y-2"
            >
              {userData.comprobanteEstudiante ? (
                <>
                  <FileCheck className="size-10 text-secondary" />
                  <p className="font-medium text-sm text-secondary">Comprobante cargado</p>
                  <p className="text-xs text-muted-foreground">
                    Toca para cambiar
                  </p>
                </>
              ) : (
                <>
                  <Upload className="size-10 text-muted-foreground" />
                  <p className="font-medium text-sm">Subir Comprobante</p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG o PDF
                  </p>
                </>
              )}
            </label>
          </div>
          {userData.comprobanteEstudiante && (
            <div className="bg-muted/50 p-3 rounded-lg">
              <p className="text-xs text-muted-foreground mb-2">Vista previa:</p>
              {userData.comprobanteEstudiante.startsWith("data:image") ? (
                <img
                  src={userData.comprobanteEstudiante}
                  alt="Comprobante"
                  className="max-w-full h-auto rounded border"
                />
              ) : (
                <div className="flex items-center space-x-2 text-sm">
                  <FileCheck className="size-5 text-secondary" />
                  <span>Documento PDF cargado</span>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent/90 h-12 text-base">
        <Save className="size-5 mr-2" />
        Guardar Cambios
      </Button>
    </div>
  );
}

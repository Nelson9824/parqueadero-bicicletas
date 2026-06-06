import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Search, User, CheckCircle, XCircle, Ban } from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  role: "estudiante" | "guardia" | "admin";
  status: "activo" | "inactivo" | "suspendido";
  bikes: number;
  lastAccess: string;
}

export function AdminUsuarios() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users] = useState<UserData[]>([
    {
      id: "1",
      name: "Juan Pérez",
      email: "juan.perez@universidad.edu",
      role: "estudiante",
      status: "activo",
      bikes: 2,
      lastAccess: "Hace 1 hora",
    },
    {
      id: "2",
      name: "María García",
      email: "maria.garcia@universidad.edu",
      role: "estudiante",
      status: "activo",
      bikes: 1,
      lastAccess: "Hace 2 horas",
    },
    {
      id: "3",
      name: "Carlos Rodríguez",
      email: "carlos.rodriguez@universidad.edu",
      role: "guardia",
      status: "activo",
      bikes: 0,
      lastAccess: "Hace 30 min",
    },
    {
      id: "4",
      name: "Ana Martínez",
      email: "ana.martinez@universidad.edu",
      role: "estudiante",
      status: "suspendido",
      bikes: 1,
      lastAccess: "Hace 3 días",
    },
    {
      id: "5",
      name: "Pedro López",
      email: "pedro.lopez@universidad.edu",
      role: "estudiante",
      status: "activo",
      bikes: 3,
      lastAccess: "Hace 15 min",
    },
  ]);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "activo":
        return "bg-green-100 text-green-700 border-green-300";
      case "inactivo":
        return "bg-gray-100 text-gray-700 border-gray-300";
      case "suspendido":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700";
      case "guardia":
        return "bg-blue-100 text-blue-700";
      case "estudiante":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const activeUsers = users.filter((u) => u.status === "activo").length;
  const suspendedUsers = users.filter((u) => u.status === "suspendido").length;

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-1">Gestión de Usuarios</h1>
        <p className="text-sm text-muted-foreground">
          Administra todos los usuarios del sistema
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-3">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Total</p>
              <p className="text-2xl font-bold text-primary">{users.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Activos</p>
              <p className="text-2xl font-bold text-green-600">{activeUsers}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Suspendidos</p>
              <p className="text-2xl font-bold text-red-600">{suspendedUsers}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-input-background h-11"
            />
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">
            Usuarios ({filteredUsers.length})
          </CardTitle>
          <CardDescription className="text-sm">
            Lista completa de usuarios
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-2">
            {filteredUsers.map((user) => (
              <Card key={user.id}>
                <CardContent className="p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start space-x-2.5 flex-1 min-w-0">
                      <div className="size-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <User className="size-5 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-0.5">
                          <p className="font-semibold text-sm truncate">{user.name}</p>
                          <Badge className={`text-[10px] px-1.5 py-0 ${getRoleColor(user.role)}`}>
                            {user.role}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded border flex-shrink-0 ml-2 ${getStatusColor(
                        user.status
                      )}`}
                    >
                      {user.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <span className="text-muted-foreground">
                        {user.bikes} bicicleta{user.bikes !== 1 ? "s" : ""}
                      </span>
                      <span className="text-muted-foreground">
                        {user.lastAccess}
                      </span>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-7 px-2"
                      >
                        {user.status === "activo" ? (
                          <Ban className="size-3 text-red-600" />
                        ) : (
                          <CheckCircle className="size-3 text-green-600" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

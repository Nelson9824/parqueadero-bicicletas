import { useEffect } from "react";
import { Outlet, useNavigate, NavLink } from "react-router";
import { Home, User, Bike, QrCode, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import logoQRide from "../../imports/image-1.png";

export function Layout() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const navItems = [
    { path: "/dashboard", icon: Home, label: "Inicio" },
    { path: "/perfil", icon: User, label: "Perfil" },
    { path: "/bicicletas", icon: Bike, label: "Bicicletas" },
    { path: "/scanner", icon: QrCode, label: "Scanner" },
  ];

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <nav className="bg-white shadow-md sticky top-0 z-50" style={{ borderBottom: "3px solid #FF7A00" }}>
        <div className="px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center">
              <img src={logoQRide} alt="QRide" style={{ height: "38px", objectFit: "contain" }} />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-primary hover:bg-muted"
            >
              <LogOut className="size-4" />
              <span className="ml-2 hidden sm:inline">Salir</span>
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto pb-20 px-4 pt-4">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-2xl z-50">
        <div className="grid grid-cols-4 h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center transition-all ${
                  isActive
                    ? "text-accent"
                    : "text-muted-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`size-6 ${isActive ? "mb-0.5" : "mb-1"}`} strokeWidth={isActive ? 2.5 : 2} />
                  <span className={`text-xs ${isActive ? "font-semibold" : "font-medium"}`}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

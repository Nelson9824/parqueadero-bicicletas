import { createBrowserRouter } from "react-router";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { UserProfile } from "./components/UserProfile";
import { BikeRegistry } from "./components/BikeRegistry";
import { QRScanner } from "./components/QRScanner";
import { Layout } from "./components/Layout";

import { GuardLayout } from "./components/GuardLayout";
import { GuardScanner } from "./components/GuardScanner";
import { GuardAlertas } from "./components/GuardAlertas";
import { GuardIncidentes } from "./components/GuardIncidentes";

import { AdminLayout } from "./components/AdminLayout";
import { AdminDashboard } from "./components/AdminDashboard";
import { AdminUsuarios } from "./components/AdminUsuarios";
import { AdminReportes } from "./components/AdminReportes";
import { AdminConfiguracion } from "./components/AdminConfiguracion";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      {
        path: "dashboard",
        Component: Dashboard,
      },
      {
        path: "perfil",
        Component: UserProfile,
      },
      {
        path: "bicicletas",
        Component: BikeRegistry,
      },
      {
        path: "scanner",
        Component: QRScanner,
      },
    ],
  },
  {
    path: "/guardia",
    Component: GuardLayout,
    children: [
      {
        path: "scanner",
        Component: GuardScanner,
      },
      {
        path: "alertas",
        Component: GuardAlertas,
      },
      {
        path: "incidentes",
        Component: GuardIncidentes,
      },
    ],
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      {
        path: "dashboard",
        Component: AdminDashboard,
      },
      {
        path: "usuarios",
        Component: AdminUsuarios,
      },
      {
        path: "reportes",
        Component: AdminReportes,
      },
      {
        path: "configuracion",
        Component: AdminConfiguracion,
      },
    ],
  },
]);

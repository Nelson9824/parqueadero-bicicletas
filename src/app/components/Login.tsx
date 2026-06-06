import { useState } from "react";
import { useNavigate } from "react-router";
import { User, Lock, Shield, Crown, ArrowLeft, Mail, CheckCircle } from "lucide-react";
import logoQRide from "../../imports/image-1.png";

type UserRole = "estudiante" | "guardia" | "admin";

function MountainDecoration() {
  return (
    <svg
      viewBox="0 0 390 230"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      style={{ display: "block" }}
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Dark blue peak — taller, center-right, behind */}
      <path
        d="M 390 230 L 390 140 L 265 20 Q 248 4 228 16 L 105 140 L 105 230 Z"
        fill="#044C71"
      />
      {/* Medium blue peak — shorter, left, in front */}
      <path
        d="M -10 230 L -10 150 L 110 55 Q 128 38 148 55 L 285 185 Q 310 210 340 200 L 390 185 L 390 230 Z"
        fill="#0376B2"
      />
    </svg>
  );
}

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>("estudiante");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const roles = [
    { value: "estudiante" as UserRole, label: "Estudiante", icon: User },
    { value: "guardia" as UserRole, label: "Guardia", icon: Shield },
    { value: "admin" as UserRole, label: "Admin", icon: Crown },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userRole", selectedRole);
    if (isRegister) localStorage.setItem("userEmail", email);

    if (selectedRole === "guardia") navigate("/guardia/scanner");
    else if (selectedRole === "admin") navigate("/admin/dashboard");
    else navigate("/dashboard");
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSent(true);
  };

  if (showForgot) {
    return (
      <div className="flex flex-col bg-white" style={{ minHeight: "100vh" }}>
        <div className="flex flex-col px-8 pt-10 pb-4">
          <button
            onClick={() => { setShowForgot(false); setForgotSent(false); setForgotEmail(""); }}
            className="flex items-center gap-2 mb-8 self-start"
            style={{ color: "#044C71" }}
          >
            <ArrowLeft style={{ width: "20px", height: "20px" }} />
            <span style={{ fontSize: "14px", fontWeight: 600 }}>Volver</span>
          </button>

          <img src={logoQRide} alt="QRide" className="mb-6 self-center" style={{ height: "70px", objectFit: "contain" }} />

          {forgotSent ? (
            <div className="flex flex-col items-center text-center gap-4 mt-4">
              <CheckCircle style={{ width: "64px", height: "64px", color: "#FF7A00" }} strokeWidth={1.5} />
              <h2 style={{ color: "#044C71", fontSize: "18px", fontWeight: 700 }}>¡Correo enviado!</h2>
              <p style={{ color: "#6b7a85", fontSize: "14px", lineHeight: "1.6" }}>
                Revisa tu bandeja de entrada en<br />
                <span style={{ color: "#0376B2", fontWeight: 600 }}>{forgotEmail}</span><br />
                y sigue las instrucciones para restablecer tu contraseña.
              </p>
              <button
                onClick={() => { setShowForgot(false); setForgotSent(false); setForgotEmail(""); }}
                className="w-full rounded-full text-white mt-4"
                style={{ background: "#FF7A00", height: "52px", fontSize: "15px", fontWeight: 700 }}
              >
                Volver al inicio de sesión
              </button>
            </div>
          ) : (
            <>
              <h2 style={{ color: "#044C71", fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
                ¿Olvidaste tu contraseña?
              </h2>
              <p style={{ color: "#6b7a85", fontSize: "13px", marginBottom: "28px", lineHeight: "1.6" }}>
                Ingresa tu correo institucional y te enviaremos las instrucciones para restablecerla.
              </p>

              <form onSubmit={handleForgotSubmit} className="flex flex-col gap-4">
                <div
                  className="flex items-center w-full rounded-full px-4"
                  style={{ background: "#F1F5F9", height: "52px" }}
                >
                  <Mail style={{ width: "20px", height: "20px", color: "#044C71", flexShrink: 0 }} strokeWidth={2} />
                  <input
                    type="email"
                    placeholder="Correo institucional"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    required
                    className="flex-1 bg-transparent outline-none ml-3"
                    style={{ fontSize: "14px", color: "#044C71" }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full text-white"
                  style={{ background: "#FF7A00", height: "52px", fontSize: "15px", fontWeight: 700 }}
                >
                  Enviar instrucciones
                </button>
              </form>
            </>
          )}
        </div>
        <div className="flex-1" />
        <div style={{ marginBottom: "-2px" }}><MountainDecoration /></div>
        <div style={{ background: "#FF7A00", height: "22px", width: "100%" }} />
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-white" style={{ minHeight: "100vh" }}>
      {/* Top section */}
      <div className="flex flex-col items-center pt-10 pb-4 px-8">
        {/* Logo */}
        <img
          src={logoQRide}
          alt="QRide"
          className="mb-2"
          style={{ height: "80px", objectFit: "contain" }}
        />

        <p
          className="mb-6"
          style={{ color: "#6b7a85", fontSize: "13px" }}
        >
          {isRegister ? "Crea tu cuenta" : "Parqueadero de Bicicletas"}
        </p>

        {/* Role selector */}
        <div className="flex gap-2 mb-5 w-full">
          {roles.map((role) => (
            <button
              key={role.value}
              type="button"
              onClick={() => setSelectedRole(role.value)}
              className="flex-1 flex flex-col items-center py-2.5 rounded-xl border-2 transition-all"
              style={{
                borderColor: selectedRole === role.value ? "#FF7A00" : "#e2e8f0",
                background: selectedRole === role.value ? "#FFF5EB" : "#fff",
                color: selectedRole === role.value ? "#FF7A00" : "#6b7a85",
              }}
            >
              <role.icon style={{ width: "20px", height: "20px", marginBottom: "2px" }} strokeWidth={2} />
              <span style={{ fontSize: "11px", fontWeight: 600 }}>{role.label}</span>
            </button>
          ))}
        </div>

        {/* Email input */}
        <div
          className="flex items-center w-full rounded-full mb-3 px-4"
          style={{ background: "#F1F5F9", height: "52px" }}
        >
          <User style={{ width: "20px", height: "20px", color: "#044C71", flexShrink: 0 }} strokeWidth={2} />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-transparent outline-none ml-3"
            style={{ fontSize: "14px", color: "#044C71" }}
          />
        </div>

        {/* Password input */}
        <div
          className="flex items-center w-full rounded-full mb-2 px-4"
          style={{ background: "#F1F5F9", height: "52px" }}
        >
          <Lock style={{ width: "20px", height: "20px", color: "#044C71", flexShrink: 0 }} strokeWidth={2} />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="flex-1 bg-transparent outline-none ml-3"
            style={{ fontSize: "14px", color: "#044C71" }}
          />
        </div>

        {!isRegister && (
          <button
            type="button"
            className="self-start mb-5 ml-2"
            style={{ fontSize: "12px", color: "#0376B2" }}
            onClick={() => setShowForgot(true)}
          >
            ¿Olvidó su contraseña?
          </button>
        )}

        {isRegister && <div className="mb-5" />}

        {/* Submit button */}
        <form onSubmit={handleSubmit} className="w-full">
          <button
            type="submit"
            className="w-full rounded-full text-white transition-opacity active:opacity-80"
            style={{
              background: "#FF7A00",
              height: "52px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.05em",
            }}
          >
            {isRegister ? "Registrarse" : "Ingresar"}
          </button>
        </form>

        <button
          type="button"
          className="mt-4"
          style={{ fontSize: "13px", color: "#0376B2" }}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "Registrar"}
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Mountain decoration bottom */}
      <div className="relative" style={{ marginBottom: "-2px" }}>
        <MountainDecoration />
      </div>

      {/* Orange bar */}
      <div style={{ background: "#FF7A00", height: "22px", width: "100%" }} />
    </div>
  );
}

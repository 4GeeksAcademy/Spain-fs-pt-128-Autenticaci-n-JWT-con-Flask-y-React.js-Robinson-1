import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";


export const Register = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        user_name: "", 
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setshowPassword] = useState(false);
    const [showConfirmPassword, setshowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");
        
        if (!user.user_name.trim() || !user.email.trim() || !user.password.trim()) {
            setError("Todos los campos son obligatorios.");
            return;
        }

        if (user.password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (user.password !== user.confirmPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        setLoading(true);

        try {            
            const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_name: user.user_name, 
                    email: user.email,
                    password: user.password
                })
            });

            const data = await response.json();

            if (response.ok) {
                setLoading(false);
                setSuccessMessage("¡Usuario registrado con éxito! Redirigiendo al login...");
                
                setTimeout(() => {
                    navigate("/login");
                }, 2000);

            } else {
                setLoading(false);                
                setError(data.Error || data.error || "No se pudo completar el registro.");
            }
        } catch (err) {
            setLoading(false);
            setError("Error de conexión con el servidor.");
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "85vh" }}>
            <div className="col-12 col-md-8 col-lg-5">
                
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden">                    
                    
                    <div className="bg-primary bg-gradient p-4 text-white text-center">
                        <i className="fa-solid fa-user-plus fa-3x mb-3"></i>
                        <h2 className="fw-bold mb-0">Crea tu Cuenta</h2>
                        <p className="small opacity-75">Únete a nuestra comunidad hoy mismo</p>
                    </div>

                    <div className="card-body p-4 p-md-5 bg-white">
                        {/* Alertas */}
                        {error && (
                            <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center mb-4" role="alert">
                                <i className="fa-solid fa-circle-exclamation me-2"></i>
                                <div className="small">{error}</div>
                            </div>
                        )}

                        {successMessage && (
                            <div className="alert alert-success border-0 shadow-sm d-flex align-items-center mb-4" role="alert">
                                <i className="fa-solid fa-circle-check me-2"></i>
                                <div className="small">{successMessage}</div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {/* Nombre de Usuario */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold text-secondary small">Nombre de Usuario</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0 text-muted">
                                        <i className="fa-solid fa-at"></i>
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Tu apodo"
                                        className="form-control bg-light border-start-0 fs-6"
                                        name="user_name"
                                        value={user.user_name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold text-secondary small">Correo Electrónico</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0 text-muted">
                                        <i className="fa-solid fa-envelope"></i>
                                    </span>
                                    <input
                                        type="email"
                                        placeholder="ejemplo@correo.com"
                                        className="form-control bg-light border-start-0 fs-6"
                                        name="email"
                                        value={user.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Contraseña */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold text-secondary small">Contraseña</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0 text-muted">
                                        <i className="fa-solid fa-lock"></i>
                                    </span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Mínimo 6 caracteres"
                                        className="form-control bg-light border-start-0 border-end-0 fs-6"
                                        name="password"
                                        value={user.password}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="input-group-text bg-light border-start-0 text-muted"
                                        onClick={() => setshowPassword((s) => !s)}
                                    >
                                        <i className={showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} />
                                    </button>
                                </div>
                            </div>

                            {/* Confirmar Contraseña */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold text-secondary small">Confirmar Contraseña</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0 text-muted">
                                        <i className="fa-solid fa-shield-halved"></i>
                                    </span>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        placeholder="Repite tu clave"
                                        className="form-control bg-light border-start-0 border-end-0 fs-6"
                                        name="confirmPassword"
                                        value={user.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="input-group-text bg-light border-start-0 text-muted"
                                        onClick={() => setshowConfirmPassword((s) => !s)}
                                    >
                                        <i className={showConfirmPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} />
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg w-100 rounded-pill shadow-sm fw-bold mt-2"
                                disabled={loading}
                            >
                                {loading ? (
                                    <span>
                                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                        Registrando...
                                    </span>
                                ) : (
                                    "Crear Cuenta"
                                )}
                            </button>

                            <div className="text-center mt-4 pt-2">
                                <p className="mb-0 text-muted small">¿Ya tienes una cuenta?</p>
                                <Link to="/login" className="text-primary fw-bold text-decoration-none small">
                                    Inicia sesión aquí
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

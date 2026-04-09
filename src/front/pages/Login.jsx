import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/backEndServices";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Login = () => {
    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");

        if (!user.email.trim() || !user.password.trim()) {
            setError("Se requiere correo electrónico y contraseña.");
            return;
        }

        setLoading(true);
        const response = await login(user);

        if (response.error) {
            setError(response.error);
            setLoading(false);
            return;
        }

        sessionStorage.setItem("token", response.token);

        dispatch({ type: "auth_login", payload: { token: response.token } });

        if (response.user) {
            dispatch({ type: "auth_set_user", payload: response.user });
        }

        setLoading(false);
        setSuccessMessage("¡Inicio de sesión exitoso! Entrando...");

        setTimeout(() => {
            navigate("/private");
        }, 1500);
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "85vh" }}>
            <div className="col-12 col-md-8 col-lg-5">                
               
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden">                    
                    
                    <div className="bg-primary bg-gradient p-4 text-white text-center">
                        <i className="fa-solid fa-user-lock fa-3x mb-3"></i>
                        <h2 className="fw-bold mb-0">Bienvenido de nuevo</h2>
                        <p className="small opacity-75">Ingresa tus credenciales para continuar</p>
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
                            {/* Input Email*/}
                            <div className="mb-4">
                                <label className="form-label fw-semibold text-secondary">Correo Electrónico</label>
                                <div className="input-group input-group-lg">
                                    <span className="input-group-text bg-light border-end-0 text-muted">
                                        <i className="fa-solid fa-envelope"></i>
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="ejemplo@correo.com"
                                        className="form-control bg-light border-start-0 fs-6"
                                        value={user.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Input Contraseña   */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold text-secondary">Contraseña</label>
                                <div className="input-group input-group-lg">
                                    <span className="input-group-text bg-light border-end-0 text-muted">
                                        <i className="fa-solid fa-key"></i>
                                    </span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Tu contraseña"
                                        className="form-control bg-light border-start-0 border-end-0 fs-6"
                                        value={user.password}
                                        onChange={handleChange}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="input-group-text bg-light border-start-0 text-muted"
                                        onClick={() => setShowPassword((s) => !s)}
                                    >
                                        <i className={showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} />
                                    </button>
                                </div>
                            </div>

                            {/* Botón */}
                            <button
                                type="submit"
                                className="btn btn-primary btn-lg w-100 rounded-pill shadow mt-2 fw-bold"
                                disabled={loading}
                            >
                                {loading ? (
                                    <span>
                                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                        Verificando...
                                    </span>
                                ) : (
                                    "Iniciar Sesión"
                                )}
                            </button>

                            {/* Para ir a Registro */}
                            <div className="text-center mt-4 pt-2">
                                <p className="mb-0 text-muted small">¿No tienes cuenta aún?</p>
                                <Link to="/register" className="text-primary fw-bold text-decoration-none small hover-underline">
                                    Crea una cuenta ahora
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};



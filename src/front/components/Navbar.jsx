import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        const checkToken = () => {
            const tokenInStorage = sessionStorage.getItem("token");           
            if (!tokenInStorage && store.token) {
                dispatch({ type: "auth_logout" });
                if (window.location.pathname === "/private") {
                    navigate("/login");
                }
            }
        };

        const interval = setInterval(checkToken, 2000);
        window.addEventListener("storage", checkToken);
        
        return () => {
            clearInterval(interval);
            window.removeEventListener("storage", checkToken);
        };
    }, [store.token, navigate, dispatch]);

    const handleLogout = () => {        
        sessionStorage.removeItem("token"); 
        
        // Limpia el estado global
        dispatch({ type: "auth_logout" });        
        
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2">
            <div className="container">
                <Link to="/" className="text-decoration-none">
                    <span className="navbar-brand fw-bold text-primary fs-4">
                        <i className="fa-solid fa-shield-halved me-2"></i>
                        JWT App
                    </span>
                </Link>

                <button 
                    className="navbar-toggler border-0" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">                    
                    <div className="navbar-nav ms-auto gap-2 pt-3 pt-lg-0 d-flex flex-column flex-lg-row align-items-center">
                        {!store.token ? (
                            <>                                
                                <Link to="/login" className="text-decoration-none w-100 w-lg-auto">
                                    <button className="btn btn-outline-primary rounded-pill px-4 btn-sm fw-bold text-nowrap w-100">
                                        Iniciar Sesión
                                    </button>
                                </Link>
                                <Link to="/register" className="text-decoration-none w-100 w-lg-auto">
                                    <button className="btn btn-primary rounded-pill px-4 btn-sm shadow-sm fw-bold text-nowrap w-100">
                                        Registrarse
                                    </button>
                                </Link>
                            </>
                        ) : (
                            <>                                                                
                                <Link to="/private" className="text-decoration-none w-100 w-lg-auto">
                                    <button className="btn btn-light rounded-pill px-3 btn-sm border-0 fw-bold text-nowrap w-100">
                                        <i className="fa-solid fa-user-circle me-1"></i> Área privada de {store.user?.user_name || "Usuario"}
                                    </button>
                                </Link>
                                <button
                                    className="btn btn-danger rounded-pill px-4 btn-sm shadow-sm fw-bold text-nowrap w-100"
                                    onClick={handleLogout}
                                >
                                    Cerrar Sesión
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};
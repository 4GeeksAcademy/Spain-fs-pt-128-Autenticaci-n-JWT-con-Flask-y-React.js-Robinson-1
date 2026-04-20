import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { verifyToken } from "../services/backEndServices"; 

export const Private = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        // vigila tanto el sessionStorage como el estado global (store.token)
        if (!token || !store.token) {            
            navigate("/login");
        } else {            
            verifyToken(token, dispatch);
        }
        
    }, [navigate, dispatch, store.token]);

    return (
        <div className="container d-flex align-items-center justify-content-center flex-grow-1 my-5">
            <div className="row justify-content-center w-100">
                <div className="col-12 col-md-8 col-lg-6">
                    <div className="card shadow-lg border-0 rounded-4 text-center p-4 bg-white">
                        <div className="card-body">
                            <h1 className="display-5 fw-bold text-primary mb-3">Área Privada</h1>
                            <hr className="my-4" />                            
                           
                            <h2 className="fw-bold mb-3">
                                ¡Bienvenido, {store.user?.user_name || "Cargando..."}!
                            </h2>

                            <div className="mb-4">
                                <img
                                    src="https://agendapro.com/blog/wp-content/uploads/sites/2/2021/06/image-gen-1.webp"
                                    alt="Bienvenido"
                                    className="img-fluid rounded-4 shadow"
                                    style={{ maxHeight: "400px" }}
                                />
                            </div>

                            <Link to="/" className="text-decoration-none">
                                <span className="btn btn-primary btn-lg rounded-pill px-5 shadow-sm">
                                    Volver al Inicio
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
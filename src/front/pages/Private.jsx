import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Private = ({ match }) => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  useEffect(() => {
    const validateToken = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) {
        dispatch({ type: "auth_logout" });
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/profile", {
          method: "GET",
          headers: {
            "Authorization": "Bearer " + token
          }
        });

        if (response.ok) {
          const data = await response.json();
          dispatch({ type: "auth_set_user", payload: data });
        } else {
          dispatch({ type: "auth_logout" });
          navigate("/login");
        }
      } catch (error) {
        console.log("Error de conexión al validar");
      }
    };

    validateToken();
  }, [navigate, dispatch]);

  return (
    <div className="container d-flex align-items-center justify-content-center flex-grow-1 my-5">
      <div className="row justify-content-center w-100">
        <div className="col-12 col-md-8 col-lg-6">

          <div className="card shadow-lg border-0 rounded-4 text-center p-4 bg-white">
            <div className="card-body">

              <h1 className="display-5 fw-bold text-primary mb-3">Área Privada</h1>
              <hr className="my-4" />
              <h2 className="fw-bold mb-3">¡Bienvenido, {store.user?.user_name || "Usuario"}!</h2>

              {/* <div className="alert alert-info border-0 rounded-3 shadow-sm mb-4">
                <p className="lead mb-0">
                  Has accedido correctamente.
                </p>
              </div> */}

              <div className="mb-4">
                <img
                  src="https://agendapro.com/blog/wp-content/uploads/sites/2/2021/06/image-gen-1.webp"
                  alt="Bienvenido"
                  className="img-fluid rounded-4 shadow"
                  style={{ maxHeight: "600px" }}
                />
              </div>

              <Link to="/" className="text-decoration-none">
                <span className="btn btn-primary btn-lg rounded-pill w-40 shadow-sm" role="button">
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

Private.propTypes = {
  match: PropTypes.object
};


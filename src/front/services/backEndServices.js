export const login = async (user) => {
    try {
        const response = await fetch(
            `${import.meta.env.VITE_BACKEND_URL}/api/login`,
            {
                method: "POST",
                body: JSON.stringify(user),
                headers: {
                    "Content-Type": "application/json",
                },
            },
        );

        const data = await response.json();

        if (!response.ok) {            
            return { error: data.Error || data.error || "Credenciales incorrectas" };
        }

        return data; 
    } catch (error) {
        return { error: "No se pudo conectar con el servidor. Verifica que el backend esté corriendo." };
    }
};

// --- VERIFICACIÓN DE TOKEN  ---
export const verifyToken = async (token, dispatch) => {
    // Si no hay token, forzamos el cierre de sesión
    if (!token) {
        dispatch({ type: "auth_logout" });
        return;
    }

    try {
        const response = await fetch(
            `${import.meta.env.VITE_BACKEND_URL}/api/profile`, 
            {
                method: "GET",
                headers: {                    
                    "Authorization": `Bearer ${token}`,
                },
            },
        );

        if (!response.ok) {
            // Si el token es inválido o expiró, limpiamos la sesión
            sessionStorage.removeItem("token");
            dispatch({ type: "auth_logout" });
            return;
        }
        
        const user = await response.json();
        dispatch({ type: "auth_set_user", payload: user });
        
    } catch (error) {
        console.error("Error de red verificando el token:", error);
    }
};








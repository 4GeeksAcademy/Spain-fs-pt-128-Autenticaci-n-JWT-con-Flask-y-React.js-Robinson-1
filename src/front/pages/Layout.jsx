import React, { useEffect } from "react"; 
import { Outlet } from "react-router-dom/dist";
import ScrollToTop from "../components/ScrollToTop";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { verifyToken } from "../services/backEndServices";

export const Layout = () => {
    const { dispatch } = useGlobalReducer();

    useEffect(() => {        
        const token = sessionStorage.getItem("token");
       
        if (token) {
            verifyToken(token, dispatch);
        }
    }, [dispatch]); 

    return (
        <ScrollToTop>            
            <div className="d-flex flex-column min-vh-100">
                <Navbar />               
                
                <div className="flex-grow-1">                    
                    <Outlet />
                </div>
                
                <Footer />
            </div>
        </ScrollToTop>
    );
};

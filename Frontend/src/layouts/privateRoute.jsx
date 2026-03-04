import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { userAuthStore } from "../store/auth";

const privateRoute = ({children}) => {
    const loggedIn  = userAuthStore((state) => state.isLoggedIn)();
    return loggedIn? <>children</>: <Navigate to='/login' />
};

export default privateRoute;
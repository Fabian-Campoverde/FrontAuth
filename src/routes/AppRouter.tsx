
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Login , Register, Welcome } from "../pages";
import { RoutesWithNotFound } from "../components";
import { PrivateGuard } from "../guard/PrivateGuard";
import { PrivateRouter } from "../pages/private/PrivateRouter";

export const AppRouter = () => {
    return (
        <BrowserRouter>
        <RoutesWithNotFound> 
            <Route path="/" element={<Welcome />} />
            {/* Add more routes here as needed */}
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<div>Contact</div>} />
            <Route path="/register" element={<Register />} />
            <Route element={<PrivateGuard />}>
            <Route path="/*" element={<PrivateRouter />} />
        </Route>
        </RoutesWithNotFound>
        </BrowserRouter>
    )
}
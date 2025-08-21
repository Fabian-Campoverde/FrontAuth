import {  Route } from "react-router-dom"
import { RoutesWithNotFound } from "../../components"
import { Dashboard } from "./Dashboard"



export const PrivateRouter = () => {
    return (
        <RoutesWithNotFound>
            {/* <Route path="/" element={<Navigate to="/dashboard" />} /> */}
            <Route path="/dashboard" element={<Dashboard />} />
            
        </RoutesWithNotFound>
    )
}
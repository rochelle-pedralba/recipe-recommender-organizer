import PrivateHeader from "./PrivateHeader"
import Dashboard from "./Dashboard"
import { AuthProvider } from "./AuthContext";

export default function DashboardLayout() {

    return(
        <>
        <div className="main-screen">
            <AuthProvider>
                <PrivateHeader />
                <Dashboard />
            </AuthProvider>
        </div>
        </>
    )
}
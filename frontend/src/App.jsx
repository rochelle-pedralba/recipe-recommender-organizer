import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from "./components/PublicHeader"
import Login from  "./components/Login" 
import Signup from "./components/Signup"
import PrivateRoute from "./components/PrivateRoute"
import DashboardLayout from "./components/DashboardLayout"
import PublicLayout from "./components/PublicLayout"
import Dashboard from "./components/Dashboard"
import ViewRecipe from "./components/ViewRecipe"
import CreateRecipe from "./components/CreateRecipe"
import EditRecipe from "./components/EditRecipe"

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout/>}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* Protected dashboard routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route path="view-recipe" element={<ViewRecipe />} />
          <Route path="create-recipe" element={<CreateRecipe />} />
          <Route path="edit-recipe" element={<EditRecipe />} />
        </Route>
      </Routes>
    </Router>
  );
}
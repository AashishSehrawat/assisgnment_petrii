import { lazy, Suspense } from "react";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import { Spinner } from "./components/ui/shadcn-io/spinner";
import { AdminRoute, UserRoute } from "./components/ProtectedRoute";


const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CreateDataset = lazy(() => import("./pages/CreateDataset"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const Researchers = lazy(() => import("./pages/admin/Researchers"));

function App() {
  return (
    <>
      <Router>
        <Suspense fallback={<div className="flex items-center justify-center h-screen"><Spinner className="w-12 h-12" /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<UserRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create-dataset" element={<CreateDataset />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/approve-research" element={<Researchers />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </>
  )
}

export default App

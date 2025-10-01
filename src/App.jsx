import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import PrivateRoute from "./routes/PrivateRoute";
import LoginPage from "./pages/LoginPage";
import Facturacion from "./pages/Facturacion";
import RangeNumerationPage from "./pages/RangeNumerationPage";
import VirtualStorePage from "./pages/VirtualStorePage";
import ProductosPage from "./pages/ProductosPage";
import NoteCreditPage from "./pages/NoteCreditPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Publico */}
        <Route path="/" element={<LoginPage />} />

        {/* Privadas */}
        <Route
          path="/sistema"
          element={
            <PrivateRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/clientes"
          element={
            <PrivateRoute>
              <Layout>
                <Clientes />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/facturacion"
          element={
            <PrivateRoute>
              <Layout>
                <Facturacion />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/RangeNumerationPage"
          element={
            <PrivateRoute>
              <Layout>
                <RangeNumerationPage />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/VirtualStorePage"
          element={
            <PrivateRoute>
              <Layout>
                <VirtualStorePage />
              </Layout>
            </PrivateRoute>
          }
        />

        <Route
          path="/productos"
          element={
            <PrivateRoute>
              <Layout>
                <ProductosPage />
              </Layout>
            </PrivateRoute>
          }
        />


        <Route
          path="/notecredit"
          element={
            <PrivateRoute>
              <Layout>
                <NoteCreditPage />
              </Layout>
            </PrivateRoute>
          }
        />


        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

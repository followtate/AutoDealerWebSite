import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import { ROLES } from "../utils/constants";

import HomePage from "../pages/public/HomePage";
import CatalogPage from "../pages/public/CatalogPage";
import CarDetailsPage from "../pages/public/CarDetailsPage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardLayout from "../pages/dashboard/DashboardLayout";
import OverviewPage from "../pages/dashboard/OverviewPage";
import CarsManagePage from "../pages/dashboard/CarsManagePage";
import CustomersManagePage from "../pages/dashboard/CustomersManagePage";
import DealershipsManagePage from "../pages/dashboard/DealershipsManagePage";
import ReportsPage from "../pages/dashboard/ReportsPage";
import AuditLogPage from "../pages/dashboard/AuditLogPage";
import CustomerProfilePage from "../pages/customer/CustomerProfilePage";
import AboutPage from "../pages/public/AboutPage";
import RequestPage from "../pages/public/RequestPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/cars/:id" element={<CarDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute
              roles={[ROLES.CUSTOMER, ROLES.MANAGER, ROLES.ADMIN]}
            >
              <CustomerProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/request"
          element={
            <ProtectedRoute
              roles={[ROLES.CUSTOMER, ROLES.MANAGER, ROLES.ADMIN]}
            >
              <RequestPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={[ROLES.MANAGER, ROLES.ADMIN]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<OverviewPage />} />
          <Route path="cars" element={<CarsManagePage />} />
          <Route path="customers" element={<CustomersManagePage />} />
          <Route
            path="dealerships"
            element={
              <ProtectedRoute roles={[ROLES.ADMIN]}>
                <DealershipsManagePage />
              </ProtectedRoute>
            }
          />
          <Route path="reports" element={<ReportsPage />} />
          <Route
            path="audit"
            element={
              <ProtectedRoute roles={[ROLES.ADMIN]}>
                <AuditLogPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Route>
    </Routes>
  );
}

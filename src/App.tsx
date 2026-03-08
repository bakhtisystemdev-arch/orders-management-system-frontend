// src/App.tsx

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import ProtectedRoute from "./context/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import PremiumLoader from "./components/PremiumLoader.tsx";
import Layout from "./components/Layout.tsx";
import { Toaster} from "react-hot-toast";
import NotFound from "./pages/NotFound.tsx";
/* =====================================================
   Lazy Pages
===================================================== */

/* Auth */
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));

/* Core */
const Dashboard = lazy(() => import("./pages/Dashboard"));

/* =====================================================
   Customers Module
===================================================== */

const Customers = {
    List: lazy(() => import("./pages/customers/CustomersList")),
    Create: lazy(() => import("./pages/customers/CreateCustomer")),
    Details: lazy(() => import("./pages/customers/CustomerDetails")),
    Edit: lazy(() => import("./pages/customers/EditCustomer")),
};

/* =====================================================
   Products Module
===================================================== */

const Products = {
    List: lazy(() => import("./pages/products/ProductsList")),
    Create: lazy(() => import("./pages/products/CreateProduct")),
    Details: lazy(() => import("./pages/products/ProductDetails")),
    Edit: lazy(() => import("./pages/products/EditProduct")),
};

/* =====================================================
   Orders Module (Uncomment When Ready)
===================================================== */

const Orders = {
    List: lazy(() => import("./pages/orders/OrdersList.tsx")),
    Create: lazy(() => import("./pages/orders/CreateOrder.tsx")),
    Details: lazy(() => import("./pages/orders/OrderDetails")),
    Edit: lazy(() => import("./pages/orders/EditOrder.tsx")),
};


export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>

                <Toaster
                    position="top-center"
                    containerStyle={{
                        top: 20,
                        right: 20,
                    }}
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: "rgba(255,255,255,0.05)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "#fff",
                            padding: "16px 20px",
                            borderRadius: "18px",
                            fontSize: "14px",
                            boxShadow:
                                "0 10px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
                        },
                        success: {
                            style: {
                                background: "rgba(16,185,129,0.12)",
                                border: "1px solid rgba(16,185,129,0.4)",
                                color: "#34d399",
                            },
                            iconTheme: {
                                primary: "#34d399",
                                secondary: "#0f172a",
                            },
                        },
                        error: {
                            style: {
                                background: "rgba(239,68,68,0.12)",
                                border: "1px solid rgba(239,68,68,0.4)",
                                color: "#f87171",
                            },
                            iconTheme: {
                                primary: "#f87171",
                                secondary: "#0f172a",
                            },
                        },
                        loading: {
                            style: {
                                background: "rgba(99,102,241,0.12)",
                                border: "1px solid rgba(99,102,241,0.4)",
                                color: "#818cf8",
                            },
                        },
                    }}
                />
                <Suspense fallback={<PremiumLoader />}>
                    <Routes>

                        {/* ================= PUBLIC ================= */}

                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        {/* ================= PROTECTED ================= */}

                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <Layout />
                                </ProtectedRoute>
                            }
                        >

                            {/* Redirect /app → dashboard */}
                            <Route index element={<Navigate to="dashboard" replace />} />

                            {/* ================= DASHBOARD ================= */}
                            <Route path="dashboard" element={<Dashboard />} />

                            {/* ================= CUSTOMERS ================= */}
                            <Route path="customers">
                                <Route index element={<Customers.List />} />
                                <Route path="create" element={<Customers.Create />} />
                                <Route path=":id" element={<Customers.Details />} />
                                <Route path="edit/:id" element={<Customers.Edit />} />
                            </Route>

                            {/* ================= PRODUCTS ================= */}
                            <Route path="products">
                                <Route index element={<Products.List />} />
                                <Route path="create" element={<Products.Create />} />
                                <Route path=":id" element={<Products.Details />} />
                                <Route path="edit/:id" element={<Products.Edit />} />
                            </Route>

                            {/* ================= ORDERS ================= */}
                            {/* Uncomment when ready */}
                            <Route path="orders">
                                <Route index element={<Orders.List />} />
                                <Route path="create" element={<Orders.Create />} />
                                <Route path=":id" element={<Orders.Details />} />
                                <Route path="edit/:id" element={<Orders.Edit />} />
                            </Route>

                        </Route>

                        {/* ================= ROOT REDIRECT ================= */}
                        <Route
                            path="/"
                            element={<Navigate to="/dashboard" replace />}
                        />

                        {/* ================= 404 ================= */}
                        <Route
                            path="*"
                            element={
                                <NotFound/>
                            }
                        />

                    </Routes>
                </Suspense>
            </BrowserRouter>
        </AuthProvider>
    );
}
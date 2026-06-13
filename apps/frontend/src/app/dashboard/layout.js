import ProtectedRoute from "../routes/ProtectedRoute";

export default function ProductsLayout({ children }) {
    return <ProtectedRoute>{children}</ProtectedRoute>;
}
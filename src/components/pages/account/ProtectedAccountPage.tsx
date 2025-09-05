import ProtectedRoute from "@/components/ProtectedRoute";
import AccountPage from "./AccountPage";

export default function ProtectedAccountPage() {
  return (
    <ProtectedRoute>
      <AccountPage />
    </ProtectedRoute>
  );
}

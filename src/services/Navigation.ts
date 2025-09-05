import { useMemo } from "react";
import { useLocation } from "react-router";
import { useNavigate as RrdNavigate } from "react-router-dom";

export function useURLSearchParams() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export const useNavigate = RrdNavigate;

export function useAppNavigate() {
  const navigate = useNavigate();

  return {
    toHome() {
      navigate("/");
    },
    toLogin() {
      navigate("/auth/login");
    },
    toChangePassword({ oobCode }: { oobCode: string }) {
      navigate(`/auth/change-password?oobCode=${oobCode}`);
    },
  };
}

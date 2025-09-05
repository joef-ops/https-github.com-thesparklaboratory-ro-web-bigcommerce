// Temporary mock while waiting for private package access
// import { useGetUser } from "@thesparklaboratory/serverless-rest-starter-react-query-client";
import { useAppErrorHandlers } from "./ErrorMessaging";
import { useAuthenticatedUser } from "./Authentication";

// Temporary mock function
const useGetUser = (options: any) => {
  return {
    data: null,
    error: null,
    isLoading: false,
    isError: false,
  };
};

export function useUser() {
  const authenticatedUser = useAuthenticatedUser();
  const useGetUserReturn = useGetUser({
    query: {
      enabled: !!authenticatedUser,
    },
  });
  useAppErrorHandlers([
    {
      error: useGetUserReturn.error,
      id: "useUser",
    },
  ]);

  return useGetUserReturn;
}

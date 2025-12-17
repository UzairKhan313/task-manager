import { create } from "zustand";
import { persist } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";

type User = {
  id: string;
  email: string;
  name?: string;
};

type AuthState = {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;

  login: (token: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      login: (token) => {
        const decoded: any = jwtDecode(token);

        set({
          token,
          user: {
            id: decoded.id,
            email: decoded.email,
            name: decoded.name,
          },
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "red-star-auth", // localStorage key
    }
  )
);

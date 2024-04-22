import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTabsProviderState {

// Feat: Implement advanced routing with guards and lazy loading
import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));

// Route guards
const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  

/**
 * Custom hook for managing complex data operations with caching and error handling
 * @template T - The type of data being managed
 * @param {string} key - Unique identifier for the data
 * @param {() => Promise<T>} fetcher - Function to fetch the data
 * @param {CacheOptions} options - Configuration options for caching and error handling
 * @returns {UseDataResult<T>} Object containing data, loading state, error state, and operations
 * @example
 * ```tsx
 * const { data, loading, error, refetch } = useData(
 *   "user-profile",
 *   () => api.getUserProfile(userId),
 *   { staleTime: 5 * 60 * 1000, retryCount: 3 }
 * );
 * ```
 */
  return <>{children}</>;
};

const RequireRole = ({ children, roles }: { children: React.ReactNode; roles: string[] }) => {
  const { user } = useAuth();
  
  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return <>{children}</>;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RequireAuth><Layout /></RequireAuth>,
    children: [
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Dashboard />
          </Suspense>
        )
      },
      {
        path: "profile",
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Profile />
          </Suspense>
        )
      },
      {
        path: "settings",
        element: (
          <RequireRole roles={["admin", "manager"]}>
            <Suspense fallback={<LoadingSpinner />}>
              <Settings />
            </Suspense>
          </RequireRole>
        )
      }
    ]
  }
]);
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTabsProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTabsProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTabsProviderContext = createContext<{
    state: AdaptiveTabsProviderState;
    dispatch: React.Dispatch<AdaptiveTabsProviderAction>;
} | undefined>(undefined);

const AdaptiveTabsProviderReducer = (state: AdaptiveTabsProviderState, action: AdaptiveTabsProviderAction): AdaptiveTabsProviderState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const AdaptiveTabsProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTabsProviderReducer, initialState);

    return (
        <AdaptiveTabsProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTabsProviderContext.Provider>
    );
};

export const useAdaptiveTabsProvider = () => {
    const context = useContext(AdaptiveTabsProviderContext);
    if (!context) {
        throw new Error('useAdaptiveTabsProvider must be used within a AdaptiveTabsProviderProvider');
    }
    return context;
};
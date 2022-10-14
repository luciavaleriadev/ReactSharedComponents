import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveFormProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveFormProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveFormProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveFormProviderContext = createContext<{
    state: ResponsiveFormProviderState;
    dispatch: React.Dispatch<ResponsiveFormProviderAction>;
} | undefined>(undefined);

const ResponsiveFormProviderReducer = (state: ResponsiveFormProviderState, action: ResponsiveFormProviderAction): ResponsiveFormProviderState => {
    switch (action.type) {
        case 'SET_LOADING':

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
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };

// Style: Implement advanced responsive design
const ResponsiveGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  padding: ${props => props.theme.spacing.xl};
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: ${props => props.theme.spacing.md};
    padding: ${props => props.theme.spacing.lg};
  }
  

// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.sm};
    padding: ${props => props.theme.spacing.md};
  }
`;
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const ResponsiveFormProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveFormProviderReducer, initialState);

    return (
        <ResponsiveFormProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveFormProviderContext.Provider>
    );
};

export const useResponsiveFormProvider = () => {
    const context = useContext(ResponsiveFormProviderContext);
    if (!context) {
        throw new Error('useResponsiveFormProvider must be used within a ResponsiveFormProviderProvider');
    }
    return context;
};
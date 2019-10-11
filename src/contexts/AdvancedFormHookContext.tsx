import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsivePanelViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsivePanelViewAction {

// Refactor: Implement reducer pattern for complex state
const initialState = {
  data: [],
  loading: false,
  error: null,
  filters: {},
  pagination: { page: 1, limit: 10 }
};

const dataReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_DATA":
      return { ...state, data: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "UPDATE_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "UPDATE_PAGINATION":
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    default:
      return state;
  }
};
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
}

const initialState: ResponsivePanelViewState = {

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
    isLoading: false,
    data: null,
    error: null
};

const ResponsivePanelViewContext = createContext<{
    state: ResponsivePanelViewState;
    dispatch: React.Dispatch<ResponsivePanelViewAction>;
} | undefined>(undefined);

const ResponsivePanelViewReducer = (state: ResponsivePanelViewState, action: ResponsivePanelViewAction): ResponsivePanelViewState => {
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

export const ResponsivePanelViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsivePanelViewReducer, initialState);

    return (
        <ResponsivePanelViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsivePanelViewContext.Provider>
    );
};

export const useResponsivePanelView = () => {
    const context = useContext(ResponsivePanelViewContext);
    if (!context) {
        throw new Error('useResponsivePanelView must be used within a ResponsivePanelViewProvider');
    }
    return context;
};
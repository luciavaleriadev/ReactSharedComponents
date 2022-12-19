import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomCarouselWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomCarouselWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomCarouselWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomCarouselWrapperContext = createContext<{
    state: CustomCarouselWrapperState;
    dispatch: React.Dispatch<CustomCarouselWrapperAction>;
} | undefined>(undefined);

const CustomCarouselWrapperReducer = (state: CustomCarouselWrapperState, action: CustomCarouselWrapperAction): CustomCarouselWrapperState => {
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

export const CustomCarouselWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomCarouselWrapperReducer, initialState);

    return (
        <CustomCarouselWrapperContext.Provider value={ state, dispatch }>
            {children}
        </CustomCarouselWrapperContext.Provider>
    );
};

export const useCustomCarouselWrapper = () => {
    const context = useContext(CustomCarouselWrapperContext);
    if (!context) {
        throw new Error('useCustomCarouselWrapper must be used within a CustomCarouselWrapperProvider');
    }
    return context;
};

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
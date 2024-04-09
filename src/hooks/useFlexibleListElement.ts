import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomButtonWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomButtonWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomButtonWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomButtonWrapperContext = createContext<{
    state: CustomButtonWrapperState;
    dispatch: React.Dispatch<CustomButtonWrapperAction>;
} | undefined>(undefined);

const CustomButtonWrapperReducer = (state: CustomButtonWrapperState, action: CustomButtonWrapperAction): CustomButtonWrapperState => {
    switch (action.type) {
        case 'SET_LOADING':

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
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

export const CustomButtonWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomButtonWrapperReducer, initialState);

    return (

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
        <CustomButtonWrapperContext.Provider value={ state, dispatch }>
            {children}
        </CustomButtonWrapperContext.Provider>
    );
};

export const useCustomButtonWrapper = () => {
    const context = useContext(CustomButtonWrapperContext);
    if (!context) {
        throw new Error('useCustomButtonWrapper must be used within a CustomButtonWrapperProvider');
    }
    return context;
};
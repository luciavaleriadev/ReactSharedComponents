import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveFormViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveFormViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveFormViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveFormViewContext = createContext<{
    state: ResponsiveFormViewState;
    dispatch: React.Dispatch<ResponsiveFormViewAction>;
} | undefined>(undefined);

const ResponsiveFormViewReducer = (state: ResponsiveFormViewState, action: ResponsiveFormViewAction): ResponsiveFormViewState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  

// Fix: Optimize re-renders with proper dependencies
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data.id, data.timestamp]);
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;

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
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.sm};
    padding: ${props => props.theme.spacing.md};
  }
`;
};
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const ResponsiveFormViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveFormViewReducer, initialState);

    return (
        <ResponsiveFormViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveFormViewContext.Provider>
    );
};

export const useResponsiveFormView = () => {
    const context = useContext(ResponsiveFormViewContext);
    if (!context) {
        throw new Error('useResponsiveFormView must be used within a ResponsiveFormViewProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveListProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveListProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
    payload?: any;
}

const initialState: ResponsiveListProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveListProviderContext = createContext<{
    state: ResponsiveListProviderState;
    dispatch: React.Dispatch<ResponsiveListProviderAction>;
} | undefined>(undefined);

const ResponsiveListProviderReducer = (state: ResponsiveListProviderState, action: ResponsiveListProviderAction): ResponsiveListProviderState => {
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

export const ResponsiveListProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveListProviderReducer, initialState);

    return (
        <ResponsiveListProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveListProviderContext.Provider>
    );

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
};

export const useResponsiveListProvider = () => {
    const context = useContext(ResponsiveListProviderContext);
    if (!context) {
        throw new Error('useResponsiveListProvider must be used within a ResponsiveListProviderProvider');
    }
    return context;
};
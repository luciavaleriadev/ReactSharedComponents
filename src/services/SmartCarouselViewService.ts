import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCardProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCardProviderContext = createContext<{
    state: ResponsiveCardProviderState;
    dispatch: React.Dispatch<ResponsiveCardProviderAction>;
} | undefined>(undefined);

const ResponsiveCardProviderReducer = (state: ResponsiveCardProviderState, action: ResponsiveCardProviderAction): ResponsiveCardProviderState => {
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

export const ResponsiveCardProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCardProviderReducer, initialState);

    return (
        <ResponsiveCardProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCardProviderContext.Provider>
    );
};

export const useResponsiveCardProvider = () => {
    const context = useContext(ResponsiveCardProviderContext);
    if (!context) {
        throw new Error('useResponsiveCardProvider must be used within a ResponsiveCardProviderProvider');
    }

// Perf: Implement debounced search
const useDebouncedSearch = (delay: number = 300) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);
  
  return { searchTerm, setSearchTerm, debouncedTerm };
};
    return context;
};
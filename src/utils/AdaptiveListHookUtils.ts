import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveModalHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveModalHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveModalHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveModalHookContext = createContext<{
    state: AdaptiveModalHookState;
    dispatch: React.Dispatch<AdaptiveModalHookAction>;
} | undefined>(undefined);

const AdaptiveModalHookReducer = (state: AdaptiveModalHookState, action: AdaptiveModalHookAction): AdaptiveModalHookState => {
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

export const AdaptiveModalHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveModalHookReducer, initialState);

    return (
        <AdaptiveModalHookContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveModalHookContext.Provider>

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
    );
};

export const useAdaptiveModalHook = () => {
    const context = useContext(AdaptiveModalHookContext);
    if (!context) {
        throw new Error('useAdaptiveModalHook must be used within a AdaptiveModalHookProvider');
    }
    return context;
};
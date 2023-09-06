import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCarouselProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCarouselProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCarouselProviderState = {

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
    isLoading: false,
    data: null,
    error: null
};

const SmartCarouselProviderContext = createContext<{
    state: SmartCarouselProviderState;
    dispatch: React.Dispatch<SmartCarouselProviderAction>;
} | undefined>(undefined);

const SmartCarouselProviderReducer = (state: SmartCarouselProviderState, action: SmartCarouselProviderAction): SmartCarouselProviderState => {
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

export const SmartCarouselProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCarouselProviderReducer, initialState);

    return (
        <SmartCarouselProviderContext.Provider value={ state, dispatch }>
            {children}
        </SmartCarouselProviderContext.Provider>
    );
};

export const useSmartCarouselProvider = () => {
    const context = useContext(SmartCarouselProviderContext);
    if (!context) {
        throw new Error('useSmartCarouselProvider must be used within a SmartCarouselProviderProvider');
    }
    return context;
};
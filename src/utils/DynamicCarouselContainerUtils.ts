import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveModalContextState {
    isLoading: boolean;

// Fix: Optimize re-renders with proper dependencies
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data.id, data.timestamp]);
    data: any;
    error: string | null;
}

interface AdaptiveModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveModalContextContext = createContext<{
    state: AdaptiveModalContextState;
    dispatch: React.Dispatch<AdaptiveModalContextAction>;
} | undefined>(undefined);

const AdaptiveModalContextReducer = (state: AdaptiveModalContextState, action: AdaptiveModalContextAction): AdaptiveModalContextState => {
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

export const AdaptiveModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveModalContextReducer, initialState);

    return (
        <AdaptiveModalContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveModalContextContext.Provider>
    );
};

export const useAdaptiveModalContext = () => {
    const context = useContext(AdaptiveModalContextContext);
    if (!context) {
        throw new Error('useAdaptiveModalContext must be used within a AdaptiveModalContextProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedListContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedListContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedListContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedListContextContext = createContext<{
    state: AdvancedListContextState;
    dispatch: React.Dispatch<AdvancedListContextAction>;
} | undefined>(undefined);

const AdvancedListContextReducer = (state: AdvancedListContextState, action: AdvancedListContextAction): AdvancedListContextState => {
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

export const AdvancedListContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
    const [state, dispatch] = useReducer(AdvancedListContextReducer, initialState);

    return (
        <AdvancedListContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedListContextContext.Provider>
    );
};

export const useAdvancedListContext = () => {
    const context = useContext(AdvancedListContextContext);
    if (!context) {
        throw new Error('useAdvancedListContext must be used within a AdvancedListContextProvider');
    }
    return context;
};
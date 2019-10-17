import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedTabsContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedTabsContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedTabsContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedTabsContextContext = createContext<{
    state: AdvancedTabsContextState;
    dispatch: React.Dispatch<AdvancedTabsContextAction>;
} | undefined>(undefined);

const AdvancedTabsContextReducer = (state: AdvancedTabsContextState, action: AdvancedTabsContextAction): AdvancedTabsContextState => {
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

export const AdvancedTabsContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
    const [state, dispatch] = useReducer(AdvancedTabsContextReducer, initialState);

    return (
        <AdvancedTabsContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedTabsContextContext.Provider>
    );
};

export const useAdvancedTabsContext = () => {
    const context = useContext(AdvancedTabsContextContext);
    if (!context) {
        throw new Error('useAdvancedTabsContext must be used within a AdvancedTabsContextProvider');
    }
    return context;
};
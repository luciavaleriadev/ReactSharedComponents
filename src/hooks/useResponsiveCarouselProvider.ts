import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTabsHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTabsHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTabsHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTabsHookContext = createContext<{
    state: ResponsiveTabsHookState;
    dispatch: React.Dispatch<ResponsiveTabsHookAction>;
} | undefined>(undefined);

const ResponsiveTabsHookReducer = (state: ResponsiveTabsHookState, action: ResponsiveTabsHookAction): ResponsiveTabsHookState => {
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

export const ResponsiveTabsHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTabsHookReducer, initialState);

    return (
        <ResponsiveTabsHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTabsHookContext.Provider>
    );
};

export const useResponsiveTabsHook = () => {
    const context = useContext(ResponsiveTabsHookContext);
    if (!context) {
        throw new Error('useResponsiveTabsHook must be used within a ResponsiveTabsHookProvider');
    }
    return context;
};
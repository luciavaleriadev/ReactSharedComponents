import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCardHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCardHookContext = createContext<{
    state: ResponsiveCardHookState;
    dispatch: React.Dispatch<ResponsiveCardHookAction>;
} | undefined>(undefined);

const ResponsiveCardHookReducer = (state: ResponsiveCardHookState, action: ResponsiveCardHookAction): ResponsiveCardHookState => {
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

export const ResponsiveCardHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCardHookReducer, initialState);

    return (
        <ResponsiveCardHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCardHookContext.Provider>
    );
};

export const useResponsiveCardHook = () => {
    const context = useContext(ResponsiveCardHookContext);
    if (!context) {
        throw new Error('useResponsiveCardHook must be used within a ResponsiveCardHookProvider');
    }
    return context;
};
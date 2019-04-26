import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveAccordionHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveAccordionHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveAccordionHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveAccordionHookContext = createContext<{
    state: ResponsiveAccordionHookState;
    dispatch: React.Dispatch<ResponsiveAccordionHookAction>;
} | undefined>(undefined);

const ResponsiveAccordionHookReducer = (state: ResponsiveAccordionHookState, action: ResponsiveAccordionHookAction): ResponsiveAccordionHookState => {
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

export const ResponsiveAccordionHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveAccordionHookReducer, initialState);

    return (
        <ResponsiveAccordionHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveAccordionHookContext.Provider>
    );
};

export const useResponsiveAccordionHook = () => {
    const context = useContext(ResponsiveAccordionHookContext);
    if (!context) {
        throw new Error('useResponsiveAccordionHook must be used within a ResponsiveAccordionHookProvider');
    }
    return context;
};
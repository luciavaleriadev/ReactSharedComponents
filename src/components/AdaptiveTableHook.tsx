import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveDropdownHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveDropdownHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveDropdownHookState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveDropdownHookContext = createContext<{
    state: ResponsiveDropdownHookState;
    dispatch: React.Dispatch<ResponsiveDropdownHookAction>;
} | undefined>(undefined);

const ResponsiveDropdownHookReducer = (state: ResponsiveDropdownHookState, action: ResponsiveDropdownHookAction): ResponsiveDropdownHookState => {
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

export const ResponsiveDropdownHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveDropdownHookReducer, initialState);

    return (
        <ResponsiveDropdownHookContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveDropdownHookContext.Provider>
    );
};

export const useResponsiveDropdownHook = () => {
    const context = useContext(ResponsiveDropdownHookContext);
    if (!context) {
        throw new Error('useResponsiveDropdownHook must be used within a ResponsiveDropdownHookProvider');
    }
    return context;
};
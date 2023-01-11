import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTableProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTableProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTableProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTableProviderContext = createContext<{
    state: ResponsiveTableProviderState;
    dispatch: React.Dispatch<ResponsiveTableProviderAction>;
} | undefined>(undefined);

const ResponsiveTableProviderReducer = (state: ResponsiveTableProviderState, action: ResponsiveTableProviderAction): ResponsiveTableProviderState => {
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

export const ResponsiveTableProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTableProviderReducer, initialState);

    return (
        <ResponsiveTableProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTableProviderContext.Provider>
    );
};

export const useResponsiveTableProvider = () => {
    const context = useContext(ResponsiveTableProviderContext);
    if (!context) {
        throw new Error('useResponsiveTableProvider must be used within a ResponsiveTableProviderProvider');
    }
    return context;
};
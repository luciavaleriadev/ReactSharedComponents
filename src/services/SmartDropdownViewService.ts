import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveFormProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveFormProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveFormProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveFormProviderContext = createContext<{
    state: ResponsiveFormProviderState;
    dispatch: React.Dispatch<ResponsiveFormProviderAction>;
} | undefined>(undefined);

const ResponsiveFormProviderReducer = (state: ResponsiveFormProviderState, action: ResponsiveFormProviderAction): ResponsiveFormProviderState => {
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

export const ResponsiveFormProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveFormProviderReducer, initialState);

    return (
        <ResponsiveFormProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveFormProviderContext.Provider>
    );
};

export const useResponsiveFormProvider = () => {
    const context = useContext(ResponsiveFormProviderContext);
    if (!context) {
        throw new Error('useResponsiveFormProvider must be used within a ResponsiveFormProviderProvider');
    }
    return context;
};
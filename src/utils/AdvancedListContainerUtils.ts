import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveDropdownProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveDropdownProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveDropdownProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveDropdownProviderContext = createContext<{
    state: ResponsiveDropdownProviderState;
    dispatch: React.Dispatch<ResponsiveDropdownProviderAction>;
} | undefined>(undefined);

const ResponsiveDropdownProviderReducer = (state: ResponsiveDropdownProviderState, action: ResponsiveDropdownProviderAction): ResponsiveDropdownProviderState => {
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

export const ResponsiveDropdownProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveDropdownProviderReducer, initialState);

    return (
        <ResponsiveDropdownProviderContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveDropdownProviderContext.Provider>
    );
};

export const useResponsiveDropdownProvider = () => {
    const context = useContext(ResponsiveDropdownProviderContext);
    if (!context) {
        throw new Error('useResponsiveDropdownProvider must be used within a ResponsiveDropdownProviderProvider');
    }
    return context;
};
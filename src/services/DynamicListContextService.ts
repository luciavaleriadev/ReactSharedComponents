import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveMenuWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveMenuWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveMenuWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveMenuWrapperContext = createContext<{
    state: ResponsiveMenuWrapperState;
    dispatch: React.Dispatch<ResponsiveMenuWrapperAction>;
} | undefined>(undefined);

const ResponsiveMenuWrapperReducer = (state: ResponsiveMenuWrapperState, action: ResponsiveMenuWrapperAction): ResponsiveMenuWrapperState => {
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

export const ResponsiveMenuWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveMenuWrapperReducer, initialState);

    return (
        <ResponsiveMenuWrapperContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveMenuWrapperContext.Provider>
    );
};

export const useResponsiveMenuWrapper = () => {
    const context = useContext(ResponsiveMenuWrapperContext);
    if (!context) {
        throw new Error('useResponsiveMenuWrapper must be used within a ResponsiveMenuWrapperProvider');
    }
    return context;
};
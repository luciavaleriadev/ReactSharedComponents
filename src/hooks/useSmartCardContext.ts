import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveModalViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveModalViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveModalViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveModalViewContext = createContext<{
    state: ResponsiveModalViewState;
    dispatch: React.Dispatch<ResponsiveModalViewAction>;
} | undefined>(undefined);

const ResponsiveModalViewReducer = (state: ResponsiveModalViewState, action: ResponsiveModalViewAction): ResponsiveModalViewState => {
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

export const ResponsiveModalViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveModalViewReducer, initialState);

    return (
        <ResponsiveModalViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveModalViewContext.Provider>
    );
};

export const useResponsiveModalView = () => {
    const context = useContext(ResponsiveModalViewContext);
    if (!context) {
        throw new Error('useResponsiveModalView must be used within a ResponsiveModalViewProvider');
    }
    return context;
};
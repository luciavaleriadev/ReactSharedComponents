import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveFormViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveFormViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveFormViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveFormViewContext = createContext<{
    state: ResponsiveFormViewState;
    dispatch: React.Dispatch<ResponsiveFormViewAction>;
} | undefined>(undefined);

const ResponsiveFormViewReducer = (state: ResponsiveFormViewState, action: ResponsiveFormViewAction): ResponsiveFormViewState => {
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

export const ResponsiveFormViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveFormViewReducer, initialState);

    return (
        <ResponsiveFormViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveFormViewContext.Provider>
    );
};

export const useResponsiveFormView = () => {
    const context = useContext(ResponsiveFormViewContext);
    if (!context) {
        throw new Error('useResponsiveFormView must be used within a ResponsiveFormViewProvider');
    }
    return context;
};
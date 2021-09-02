import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveTableViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveTableViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveTableViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveTableViewContext = createContext<{
    state: ResponsiveTableViewState;
    dispatch: React.Dispatch<ResponsiveTableViewAction>;
} | undefined>(undefined);

const ResponsiveTableViewReducer = (state: ResponsiveTableViewState, action: ResponsiveTableViewAction): ResponsiveTableViewState => {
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

export const ResponsiveTableViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveTableViewReducer, initialState);

    return (
        <ResponsiveTableViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveTableViewContext.Provider>
    );
};

export const useResponsiveTableView = () => {
    const context = useContext(ResponsiveTableViewContext);
    if (!context) {
        throw new Error('useResponsiveTableView must be used within a ResponsiveTableViewProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCardContextState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCardContextContext = createContext<{
    state: ResponsiveCardContextState;
    dispatch: React.Dispatch<ResponsiveCardContextAction>;
} | undefined>(undefined);

const ResponsiveCardContextReducer = (state: ResponsiveCardContextState, action: ResponsiveCardContextAction): ResponsiveCardContextState => {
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

export const ResponsiveCardContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCardContextReducer, initialState);

    return (
        <ResponsiveCardContextContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCardContextContext.Provider>
    );
};

export const useResponsiveCardContext = () => {
    const context = useContext(ResponsiveCardContextContext);
    if (!context) {
        throw new Error('useResponsiveCardContext must be used within a ResponsiveCardContextProvider');
    }
    return context;
};
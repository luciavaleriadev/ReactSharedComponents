import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCardViewState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCardViewContext = createContext<{
    state: ResponsiveCardViewState;
    dispatch: React.Dispatch<ResponsiveCardViewAction>;
} | undefined>(undefined);

const ResponsiveCardViewReducer = (state: ResponsiveCardViewState, action: ResponsiveCardViewAction): ResponsiveCardViewState => {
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

export const ResponsiveCardViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCardViewReducer, initialState);

    return (
        <ResponsiveCardViewContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCardViewContext.Provider>
    );
};

export const useResponsiveCardView = () => {
    const context = useContext(ResponsiveCardViewContext);
    if (!context) {
        throw new Error('useResponsiveCardView must be used within a ResponsiveCardViewProvider');
    }
    return context;
};
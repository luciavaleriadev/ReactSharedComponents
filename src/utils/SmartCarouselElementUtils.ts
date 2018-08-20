import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCardContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCardContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCardContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCardContainerContext = createContext<{
    state: ResponsiveCardContainerState;
    dispatch: React.Dispatch<ResponsiveCardContainerAction>;
} | undefined>(undefined);

const ResponsiveCardContainerReducer = (state: ResponsiveCardContainerState, action: ResponsiveCardContainerAction): ResponsiveCardContainerState => {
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

export const ResponsiveCardContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCardContainerReducer, initialState);

    return (
        <ResponsiveCardContainerContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCardContainerContext.Provider>
    );
};

export const useResponsiveCardContainer = () => {
    const context = useContext(ResponsiveCardContainerContext);
    if (!context) {
        throw new Error('useResponsiveCardContainer must be used within a ResponsiveCardContainerProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveCarouselElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveCarouselElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveCarouselElementState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveCarouselElementContext = createContext<{
    state: ResponsiveCarouselElementState;
    dispatch: React.Dispatch<ResponsiveCarouselElementAction>;
} | undefined>(undefined);

const ResponsiveCarouselElementReducer = (state: ResponsiveCarouselElementState, action: ResponsiveCarouselElementAction): ResponsiveCarouselElementState => {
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

export const ResponsiveCarouselElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveCarouselElementReducer, initialState);

    return (
        <ResponsiveCarouselElementContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveCarouselElementContext.Provider>
    );
};

export const useResponsiveCarouselElement = () => {
    const context = useContext(ResponsiveCarouselElementContext);
    if (!context) {
        throw new Error('useResponsiveCarouselElement must be used within a ResponsiveCarouselElementProvider');
    }
    return context;
};
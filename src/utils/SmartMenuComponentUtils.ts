import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveMenuElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveMenuElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveMenuElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveMenuElementContext = createContext<{
    state: AdaptiveMenuElementState;
    dispatch: React.Dispatch<AdaptiveMenuElementAction>;
} | undefined>(undefined);

const AdaptiveMenuElementReducer = (state: AdaptiveMenuElementState, action: AdaptiveMenuElementAction): AdaptiveMenuElementState => {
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

export const AdaptiveMenuElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveMenuElementReducer, initialState);

    return (
        <AdaptiveMenuElementContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveMenuElementContext.Provider>
    );
};

export const useAdaptiveMenuElement = () => {
    const context = useContext(AdaptiveMenuElementContext);
    if (!context) {
        throw new Error('useAdaptiveMenuElement must be used within a AdaptiveMenuElementProvider');
    }
    return context;
};
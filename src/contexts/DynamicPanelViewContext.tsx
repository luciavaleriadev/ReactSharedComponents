import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveCardContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveCardContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveCardContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveCardContextContext = createContext<{
    state: AdaptiveCardContextState;
    dispatch: React.Dispatch<AdaptiveCardContextAction>;
} | undefined>(undefined);

const AdaptiveCardContextReducer = (state: AdaptiveCardContextState, action: AdaptiveCardContextAction): AdaptiveCardContextState => {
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

export const AdaptiveCardContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveCardContextReducer, initialState);

    return (
        <AdaptiveCardContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveCardContextContext.Provider>
    );
};

export const useAdaptiveCardContext = () => {
    const context = useContext(AdaptiveCardContextContext);
    if (!context) {
        throw new Error('useAdaptiveCardContext must be used within a AdaptiveCardContextProvider');
    }
    return context;
};
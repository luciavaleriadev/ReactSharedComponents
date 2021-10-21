import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveCardWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveCardWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveCardWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveCardWrapperContext = createContext<{
    state: AdaptiveCardWrapperState;
    dispatch: React.Dispatch<AdaptiveCardWrapperAction>;
} | undefined>(undefined);

const AdaptiveCardWrapperReducer = (state: AdaptiveCardWrapperState, action: AdaptiveCardWrapperAction): AdaptiveCardWrapperState => {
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

export const AdaptiveCardWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveCardWrapperReducer, initialState);

    return (
        <AdaptiveCardWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveCardWrapperContext.Provider>
    );
};

export const useAdaptiveCardWrapper = () => {
    const context = useContext(AdaptiveCardWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveCardWrapper must be used within a AdaptiveCardWrapperProvider');
    }
    return context;
};
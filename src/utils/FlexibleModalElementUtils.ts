import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveButtonWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveButtonWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveButtonWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveButtonWrapperContext = createContext<{
    state: AdaptiveButtonWrapperState;
    dispatch: React.Dispatch<AdaptiveButtonWrapperAction>;
} | undefined>(undefined);

const AdaptiveButtonWrapperReducer = (state: AdaptiveButtonWrapperState, action: AdaptiveButtonWrapperAction): AdaptiveButtonWrapperState => {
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

export const AdaptiveButtonWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveButtonWrapperReducer, initialState);

    return (
        <AdaptiveButtonWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveButtonWrapperContext.Provider>
    );
};

export const useAdaptiveButtonWrapper = () => {
    const context = useContext(AdaptiveButtonWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveButtonWrapper must be used within a AdaptiveButtonWrapperProvider');
    }
    return context;
};
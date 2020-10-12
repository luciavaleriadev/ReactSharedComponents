import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveButtonContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveButtonContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveButtonContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveButtonContainerContext = createContext<{
    state: AdaptiveButtonContainerState;
    dispatch: React.Dispatch<AdaptiveButtonContainerAction>;
} | undefined>(undefined);

const AdaptiveButtonContainerReducer = (state: AdaptiveButtonContainerState, action: AdaptiveButtonContainerAction): AdaptiveButtonContainerState => {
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

export const AdaptiveButtonContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveButtonContainerReducer, initialState);

    return (
        <AdaptiveButtonContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveButtonContainerContext.Provider>
    );
};

export const useAdaptiveButtonContainer = () => {
    const context = useContext(AdaptiveButtonContainerContext);
    if (!context) {
        throw new Error('useAdaptiveButtonContainer must be used within a AdaptiveButtonContainerProvider');
    }
    return context;
};
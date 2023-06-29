import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveListElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveListElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveListElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveListElementContext = createContext<{
    state: AdaptiveListElementState;
    dispatch: React.Dispatch<AdaptiveListElementAction>;
} | undefined>(undefined);

const AdaptiveListElementReducer = (state: AdaptiveListElementState, action: AdaptiveListElementAction): AdaptiveListElementState => {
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

export const AdaptiveListElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveListElementReducer, initialState);

    return (
        <AdaptiveListElementContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveListElementContext.Provider>
    );
};

export const useAdaptiveListElement = () => {
    const context = useContext(AdaptiveListElementContext);
    if (!context) {
        throw new Error('useAdaptiveListElement must be used within a AdaptiveListElementProvider');
    }
    return context;
};
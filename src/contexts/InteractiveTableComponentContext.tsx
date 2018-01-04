import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCardProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleCardProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleCardProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCardProviderContext = createContext<{
    state: FlexibleCardProviderState;
    dispatch: React.Dispatch<FlexibleCardProviderAction>;
} | undefined>(undefined);

const FlexibleCardProviderReducer = (state: FlexibleCardProviderState, action: FlexibleCardProviderAction): FlexibleCardProviderState => {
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

export const FlexibleCardProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCardProviderReducer, initialState);

    return (
        <FlexibleCardProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCardProviderContext.Provider>
    );
};

export const useFlexibleCardProvider = () => {
    const context = useContext(FlexibleCardProviderContext);
    if (!context) {
        throw new Error('useFlexibleCardProvider must be used within a FlexibleCardProviderProvider');
    }
    return context;
};
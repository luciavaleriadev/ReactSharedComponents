import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleListProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleListProviderContext = createContext<{
    state: FlexibleListProviderState;
    dispatch: React.Dispatch<FlexibleListProviderAction>;
} | undefined>(undefined);

const FlexibleListProviderReducer = (state: FlexibleListProviderState, action: FlexibleListProviderAction): FlexibleListProviderState => {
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

export const FlexibleListProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListProviderReducer, initialState);

    return (
        <FlexibleListProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleListProviderContext.Provider>
    );
};

export const useFlexibleListProvider = () => {
    const context = useContext(FlexibleListProviderContext);
    if (!context) {
        throw new Error('useFlexibleListProvider must be used within a FlexibleListProviderProvider');
    }
    return context;
};
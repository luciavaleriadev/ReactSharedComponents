import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleModalContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleModalContextContext = createContext<{
    state: FlexibleModalContextState;
    dispatch: React.Dispatch<FlexibleModalContextAction>;
} | undefined>(undefined);

const FlexibleModalContextReducer = (state: FlexibleModalContextState, action: FlexibleModalContextAction): FlexibleModalContextState => {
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

export const FlexibleModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleModalContextReducer, initialState);

    return (
        <FlexibleModalContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleModalContextContext.Provider>
    );
};

export const useFlexibleModalContext = () => {
    const context = useContext(FlexibleModalContextContext);
    if (!context) {
        throw new Error('useFlexibleModalContext must be used within a FlexibleModalContextProvider');
    }
    return context;
};
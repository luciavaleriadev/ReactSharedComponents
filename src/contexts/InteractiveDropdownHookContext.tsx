import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleModalElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleModalElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleModalElementState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleModalElementContext = createContext<{
    state: FlexibleModalElementState;
    dispatch: React.Dispatch<FlexibleModalElementAction>;
} | undefined>(undefined);

const FlexibleModalElementReducer = (state: FlexibleModalElementState, action: FlexibleModalElementAction): FlexibleModalElementState => {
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

export const FlexibleModalElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleModalElementReducer, initialState);

    return (
        <FlexibleModalElementContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleModalElementContext.Provider>
    );
};

export const useFlexibleModalElement = () => {
    const context = useContext(FlexibleModalElementContext);
    if (!context) {
        throw new Error('useFlexibleModalElement must be used within a FlexibleModalElementProvider');
    }
    return context;
};
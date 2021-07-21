import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleFormContextContext = createContext<{
    state: FlexibleFormContextState;
    dispatch: React.Dispatch<FlexibleFormContextAction>;
} | undefined>(undefined);

const FlexibleFormContextReducer = (state: FlexibleFormContextState, action: FlexibleFormContextAction): FlexibleFormContextState => {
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

export const FlexibleFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleFormContextReducer, initialState);

    return (
        <FlexibleFormContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleFormContextContext.Provider>
    );
};

export const useFlexibleFormContext = () => {
    const context = useContext(FlexibleFormContextContext);
    if (!context) {
        throw new Error('useFlexibleFormContext must be used within a FlexibleFormContextProvider');
    }
    return context;
};
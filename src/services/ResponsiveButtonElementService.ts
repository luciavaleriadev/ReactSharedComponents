import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleButtonWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleButtonWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleButtonWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleButtonWrapperContext = createContext<{
    state: FlexibleButtonWrapperState;
    dispatch: React.Dispatch<FlexibleButtonWrapperAction>;
} | undefined>(undefined);

const FlexibleButtonWrapperReducer = (state: FlexibleButtonWrapperState, action: FlexibleButtonWrapperAction): FlexibleButtonWrapperState => {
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

export const FlexibleButtonWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleButtonWrapperReducer, initialState);

    return (
        <FlexibleButtonWrapperContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleButtonWrapperContext.Provider>
    );
};

export const useFlexibleButtonWrapper = () => {
    const context = useContext(FlexibleButtonWrapperContext);
    if (!context) {
        throw new Error('useFlexibleButtonWrapper must be used within a FlexibleButtonWrapperProvider');
    }
    return context;
};
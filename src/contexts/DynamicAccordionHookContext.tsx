import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleModalWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleModalWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleModalWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleModalWrapperContext = createContext<{
    state: FlexibleModalWrapperState;
    dispatch: React.Dispatch<FlexibleModalWrapperAction>;
} | undefined>(undefined);

const FlexibleModalWrapperReducer = (state: FlexibleModalWrapperState, action: FlexibleModalWrapperAction): FlexibleModalWrapperState => {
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

export const FlexibleModalWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleModalWrapperReducer, initialState);

    return (
        <FlexibleModalWrapperContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleModalWrapperContext.Provider>
    );
};

export const useFlexibleModalWrapper = () => {
    const context = useContext(FlexibleModalWrapperContext);
    if (!context) {
        throw new Error('useFlexibleModalWrapper must be used within a FlexibleModalWrapperProvider');
    }
    return context;
};
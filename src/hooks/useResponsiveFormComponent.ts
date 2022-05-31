import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleCardWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleCardWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleCardWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleCardWrapperContext = createContext<{
    state: FlexibleCardWrapperState;
    dispatch: React.Dispatch<FlexibleCardWrapperAction>;
} | undefined>(undefined);

const FlexibleCardWrapperReducer = (state: FlexibleCardWrapperState, action: FlexibleCardWrapperAction): FlexibleCardWrapperState => {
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

export const FlexibleCardWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleCardWrapperReducer, initialState);

    return (
        <FlexibleCardWrapperContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleCardWrapperContext.Provider>
    );
};

export const useFlexibleCardWrapper = () => {
    const context = useContext(FlexibleCardWrapperContext);
    if (!context) {
        throw new Error('useFlexibleCardWrapper must be used within a FlexibleCardWrapperProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleFormWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleFormWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleFormWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleFormWrapperContext = createContext<{
    state: FlexibleFormWrapperState;
    dispatch: React.Dispatch<FlexibleFormWrapperAction>;
} | undefined>(undefined);

const FlexibleFormWrapperReducer = (state: FlexibleFormWrapperState, action: FlexibleFormWrapperAction): FlexibleFormWrapperState => {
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

export const FlexibleFormWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleFormWrapperReducer, initialState);

    return (
        <FlexibleFormWrapperContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleFormWrapperContext.Provider>
    );
};

export const useFlexibleFormWrapper = () => {
    const context = useContext(FlexibleFormWrapperContext);
    if (!context) {
        throw new Error('useFlexibleFormWrapper must be used within a FlexibleFormWrapperProvider');
    }
    return context;
};
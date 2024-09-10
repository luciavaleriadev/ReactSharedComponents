import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleMenuContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleMenuContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleMenuContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleMenuContextContext = createContext<{
    state: FlexibleMenuContextState;
    dispatch: React.Dispatch<FlexibleMenuContextAction>;
} | undefined>(undefined);

const FlexibleMenuContextReducer = (state: FlexibleMenuContextState, action: FlexibleMenuContextAction): FlexibleMenuContextState => {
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

export const FlexibleMenuContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleMenuContextReducer, initialState);

    return (
        <FlexibleMenuContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleMenuContextContext.Provider>
    );
};

export const useFlexibleMenuContext = () => {
    const context = useContext(FlexibleMenuContextContext);
    if (!context) {
        throw new Error('useFlexibleMenuContext must be used within a FlexibleMenuContextProvider');
    }
    return context;
};
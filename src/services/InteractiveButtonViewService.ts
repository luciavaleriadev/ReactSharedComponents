import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedFormContextContext = createContext<{
    state: AdvancedFormContextState;
    dispatch: React.Dispatch<AdvancedFormContextAction>;
} | undefined>(undefined);

const AdvancedFormContextReducer = (state: AdvancedFormContextState, action: AdvancedFormContextAction): AdvancedFormContextState => {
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

export const AdvancedFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedFormContextReducer, initialState);

    return (
        <AdvancedFormContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedFormContextContext.Provider>
    );
};

export const useAdvancedFormContext = () => {
    const context = useContext(AdvancedFormContextContext);
    if (!context) {
        throw new Error('useAdvancedFormContext must be used within a AdvancedFormContextProvider');
    }
    return context;
};
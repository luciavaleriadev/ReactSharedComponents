import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveDropdownContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveDropdownContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveDropdownContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveDropdownContextContext = createContext<{
    state: AdaptiveDropdownContextState;
    dispatch: React.Dispatch<AdaptiveDropdownContextAction>;
} | undefined>(undefined);

const AdaptiveDropdownContextReducer = (state: AdaptiveDropdownContextState, action: AdaptiveDropdownContextAction): AdaptiveDropdownContextState => {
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

export const AdaptiveDropdownContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveDropdownContextReducer, initialState);

    return (
        <AdaptiveDropdownContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveDropdownContextContext.Provider>
    );
};

export const useAdaptiveDropdownContext = () => {
    const context = useContext(AdaptiveDropdownContextContext);
    if (!context) {
        throw new Error('useAdaptiveDropdownContext must be used within a AdaptiveDropdownContextProvider');
    }
    return context;
};
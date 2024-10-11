import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartCardViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartCardViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartCardViewState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartCardViewContext = createContext<{
    state: SmartCardViewState;
    dispatch: React.Dispatch<SmartCardViewAction>;
} | undefined>(undefined);

const SmartCardViewReducer = (state: SmartCardViewState, action: SmartCardViewAction): SmartCardViewState => {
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

export const SmartCardViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartCardViewReducer, initialState);

    return (
        <SmartCardViewContext.Provider value={ state, dispatch }>
            {children}
        </SmartCardViewContext.Provider>
    );
};

export const useSmartCardView = () => {
    const context = useContext(SmartCardViewContext);
    if (!context) {
        throw new Error('useSmartCardView must be used within a SmartCardViewProvider');
    }
    return context;
};
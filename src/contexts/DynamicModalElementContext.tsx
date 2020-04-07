import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptivePanelContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptivePanelContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptivePanelContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptivePanelContextContext = createContext<{
    state: AdaptivePanelContextState;
    dispatch: React.Dispatch<AdaptivePanelContextAction>;
} | undefined>(undefined);

const AdaptivePanelContextReducer = (state: AdaptivePanelContextState, action: AdaptivePanelContextAction): AdaptivePanelContextState => {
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

export const AdaptivePanelContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptivePanelContextReducer, initialState);

    return (
        <AdaptivePanelContextContext.Provider value={ state, dispatch }>
            {children}
        </AdaptivePanelContextContext.Provider>
    );
};

export const useAdaptivePanelContext = () => {
    const context = useContext(AdaptivePanelContextContext);
    if (!context) {
        throw new Error('useAdaptivePanelContext must be used within a AdaptivePanelContextProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartPanelWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartPanelWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartPanelWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartPanelWrapperContext = createContext<{
    state: SmartPanelWrapperState;
    dispatch: React.Dispatch<SmartPanelWrapperAction>;
} | undefined>(undefined);

const SmartPanelWrapperReducer = (state: SmartPanelWrapperState, action: SmartPanelWrapperAction): SmartPanelWrapperState => {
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

export const SmartPanelWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartPanelWrapperReducer, initialState);

    return (
        <SmartPanelWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartPanelWrapperContext.Provider>
    );
};

export const useSmartPanelWrapper = () => {
    const context = useContext(SmartPanelWrapperContext);
    if (!context) {
        throw new Error('useSmartPanelWrapper must be used within a SmartPanelWrapperProvider');
    }
    return context;
};
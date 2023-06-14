import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedPanelHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedPanelHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedPanelHookState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedPanelHookContext = createContext<{
    state: AdvancedPanelHookState;
    dispatch: React.Dispatch<AdvancedPanelHookAction>;
} | undefined>(undefined);

const AdvancedPanelHookReducer = (state: AdvancedPanelHookState, action: AdvancedPanelHookAction): AdvancedPanelHookState => {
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

export const AdvancedPanelHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedPanelHookReducer, initialState);

    return (
        <AdvancedPanelHookContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedPanelHookContext.Provider>
    );
};

export const useAdvancedPanelHook = () => {
    const context = useContext(AdvancedPanelHookContext);
    if (!context) {
        throw new Error('useAdvancedPanelHook must be used within a AdvancedPanelHookProvider');
    }
    return context;
};
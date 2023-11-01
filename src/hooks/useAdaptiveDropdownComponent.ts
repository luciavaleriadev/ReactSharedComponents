import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedPanelProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedPanelProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedPanelProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedPanelProviderContext = createContext<{
    state: AdvancedPanelProviderState;
    dispatch: React.Dispatch<AdvancedPanelProviderAction>;
} | undefined>(undefined);

const AdvancedPanelProviderReducer = (state: AdvancedPanelProviderState, action: AdvancedPanelProviderAction): AdvancedPanelProviderState => {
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

export const AdvancedPanelProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedPanelProviderReducer, initialState);

    return (
        <AdvancedPanelProviderContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedPanelProviderContext.Provider>
    );
};

export const useAdvancedPanelProvider = () => {
    const context = useContext(AdvancedPanelProviderContext);
    if (!context) {
        throw new Error('useAdvancedPanelProvider must be used within a AdvancedPanelProviderProvider');
    }
    return context;
};
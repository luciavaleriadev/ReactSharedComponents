import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedPanelViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedPanelViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedPanelViewState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedPanelViewContext = createContext<{
    state: AdvancedPanelViewState;
    dispatch: React.Dispatch<AdvancedPanelViewAction>;
} | undefined>(undefined);

const AdvancedPanelViewReducer = (state: AdvancedPanelViewState, action: AdvancedPanelViewAction): AdvancedPanelViewState => {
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

export const AdvancedPanelViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedPanelViewReducer, initialState);

    return (
        <AdvancedPanelViewContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedPanelViewContext.Provider>
    );
};

export const useAdvancedPanelView = () => {
    const context = useContext(AdvancedPanelViewContext);
    if (!context) {
        throw new Error('useAdvancedPanelView must be used within a AdvancedPanelViewProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedTabsContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedTabsContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedTabsContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedTabsContainerContext = createContext<{
    state: AdvancedTabsContainerState;
    dispatch: React.Dispatch<AdvancedTabsContainerAction>;
} | undefined>(undefined);

const AdvancedTabsContainerReducer = (state: AdvancedTabsContainerState, action: AdvancedTabsContainerAction): AdvancedTabsContainerState => {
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

export const AdvancedTabsContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedTabsContainerReducer, initialState);

    return (
        <AdvancedTabsContainerContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedTabsContainerContext.Provider>
    );
};

export const useAdvancedTabsContainer = () => {
    const context = useContext(AdvancedTabsContainerContext);
    if (!context) {
        throw new Error('useAdvancedTabsContainer must be used within a AdvancedTabsContainerProvider');
    }
    return context;
};
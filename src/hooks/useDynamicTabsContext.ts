import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveTabsContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveTabsContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveTabsContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveTabsContainerContext = createContext<{
    state: InteractiveTabsContainerState;
    dispatch: React.Dispatch<InteractiveTabsContainerAction>;
} | undefined>(undefined);

const InteractiveTabsContainerReducer = (state: InteractiveTabsContainerState, action: InteractiveTabsContainerAction): InteractiveTabsContainerState => {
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

export const InteractiveTabsContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveTabsContainerReducer, initialState);

    return (
        <InteractiveTabsContainerContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveTabsContainerContext.Provider>
    );
};

export const useInteractiveTabsContainer = () => {
    const context = useContext(InteractiveTabsContainerContext);
    if (!context) {
        throw new Error('useInteractiveTabsContainer must be used within a InteractiveTabsContainerProvider');
    }
    return context;
};
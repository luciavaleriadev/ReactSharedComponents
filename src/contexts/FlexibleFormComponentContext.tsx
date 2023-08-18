import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveMenuContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveMenuContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveMenuContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveMenuContainerContext = createContext<{
    state: InteractiveMenuContainerState;
    dispatch: React.Dispatch<InteractiveMenuContainerAction>;
} | undefined>(undefined);

const InteractiveMenuContainerReducer = (state: InteractiveMenuContainerState, action: InteractiveMenuContainerAction): InteractiveMenuContainerState => {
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

export const InteractiveMenuContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveMenuContainerReducer, initialState);

    return (
        <InteractiveMenuContainerContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveMenuContainerContext.Provider>
    );
};

export const useInteractiveMenuContainer = () => {
    const context = useContext(InteractiveMenuContainerContext);
    if (!context) {
        throw new Error('useInteractiveMenuContainer must be used within a InteractiveMenuContainerProvider');
    }
    return context;
};
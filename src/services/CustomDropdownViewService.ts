import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveButtonContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveButtonContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveButtonContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveButtonContainerContext = createContext<{
    state: InteractiveButtonContainerState;
    dispatch: React.Dispatch<InteractiveButtonContainerAction>;
} | undefined>(undefined);

const InteractiveButtonContainerReducer = (state: InteractiveButtonContainerState, action: InteractiveButtonContainerAction): InteractiveButtonContainerState => {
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

export const InteractiveButtonContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveButtonContainerReducer, initialState);

    return (
        <InteractiveButtonContainerContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveButtonContainerContext.Provider>
    );
};

export const useInteractiveButtonContainer = () => {
    const context = useContext(InteractiveButtonContainerContext);
    if (!context) {
        throw new Error('useInteractiveButtonContainer must be used within a InteractiveButtonContainerProvider');
    }
    return context;
};
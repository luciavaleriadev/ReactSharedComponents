import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveFormContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveFormContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveFormContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveFormContextContext = createContext<{
    state: InteractiveFormContextState;
    dispatch: React.Dispatch<InteractiveFormContextAction>;
} | undefined>(undefined);

const InteractiveFormContextReducer = (state: InteractiveFormContextState, action: InteractiveFormContextAction): InteractiveFormContextState => {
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

export const InteractiveFormContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveFormContextReducer, initialState);

    return (
        <InteractiveFormContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveFormContextContext.Provider>
    );
};

export const useInteractiveFormContext = () => {
    const context = useContext(InteractiveFormContextContext);
    if (!context) {
        throw new Error('useInteractiveFormContext must be used within a InteractiveFormContextProvider');
    }
    return context;
};
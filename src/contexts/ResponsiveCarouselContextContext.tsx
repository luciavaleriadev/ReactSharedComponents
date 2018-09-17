import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveFormProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveFormProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveFormProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveFormProviderContext = createContext<{
    state: InteractiveFormProviderState;
    dispatch: React.Dispatch<InteractiveFormProviderAction>;
} | undefined>(undefined);

const InteractiveFormProviderReducer = (state: InteractiveFormProviderState, action: InteractiveFormProviderAction): InteractiveFormProviderState => {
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

export const InteractiveFormProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveFormProviderReducer, initialState);

    return (
        <InteractiveFormProviderContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveFormProviderContext.Provider>
    );
};

export const useInteractiveFormProvider = () => {
    const context = useContext(InteractiveFormProviderContext);
    if (!context) {
        throw new Error('useInteractiveFormProvider must be used within a InteractiveFormProviderProvider');
    }
    return context;
};
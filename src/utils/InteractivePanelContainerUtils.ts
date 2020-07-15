import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveDropdownContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveDropdownContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveDropdownContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveDropdownContextContext = createContext<{
    state: InteractiveDropdownContextState;
    dispatch: React.Dispatch<InteractiveDropdownContextAction>;
} | undefined>(undefined);

const InteractiveDropdownContextReducer = (state: InteractiveDropdownContextState, action: InteractiveDropdownContextAction): InteractiveDropdownContextState => {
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

export const InteractiveDropdownContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveDropdownContextReducer, initialState);

    return (
        <InteractiveDropdownContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveDropdownContextContext.Provider>
    );
};

export const useInteractiveDropdownContext = () => {
    const context = useContext(InteractiveDropdownContextContext);
    if (!context) {
        throw new Error('useInteractiveDropdownContext must be used within a InteractiveDropdownContextProvider');
    }
    return context;
};
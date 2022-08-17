import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveDropdownViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveDropdownViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveDropdownViewState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveDropdownViewContext = createContext<{
    state: InteractiveDropdownViewState;
    dispatch: React.Dispatch<InteractiveDropdownViewAction>;
} | undefined>(undefined);

const InteractiveDropdownViewReducer = (state: InteractiveDropdownViewState, action: InteractiveDropdownViewAction): InteractiveDropdownViewState => {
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

export const InteractiveDropdownViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveDropdownViewReducer, initialState);

    return (
        <InteractiveDropdownViewContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveDropdownViewContext.Provider>
    );
};

export const useInteractiveDropdownView = () => {
    const context = useContext(InteractiveDropdownViewContext);
    if (!context) {
        throw new Error('useInteractiveDropdownView must be used within a InteractiveDropdownViewProvider');
    }
    return context;
};
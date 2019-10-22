import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveModalViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveModalViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveModalViewState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveModalViewContext = createContext<{
    state: InteractiveModalViewState;
    dispatch: React.Dispatch<InteractiveModalViewAction>;
} | undefined>(undefined);

const InteractiveModalViewReducer = (state: InteractiveModalViewState, action: InteractiveModalViewAction): InteractiveModalViewState => {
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

export const InteractiveModalViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveModalViewReducer, initialState);

    return (
        <InteractiveModalViewContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveModalViewContext.Provider>
    );
};

export const useInteractiveModalView = () => {
    const context = useContext(InteractiveModalViewContext);
    if (!context) {
        throw new Error('useInteractiveModalView must be used within a InteractiveModalViewProvider');
    }
    return context;
};
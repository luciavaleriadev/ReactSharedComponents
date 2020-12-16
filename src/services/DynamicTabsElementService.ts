import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractivePanelContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractivePanelContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractivePanelContextState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractivePanelContextContext = createContext<{
    state: InteractivePanelContextState;
    dispatch: React.Dispatch<InteractivePanelContextAction>;
} | undefined>(undefined);

const InteractivePanelContextReducer = (state: InteractivePanelContextState, action: InteractivePanelContextAction): InteractivePanelContextState => {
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

export const InteractivePanelContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractivePanelContextReducer, initialState);

    return (
        <InteractivePanelContextContext.Provider value={ state, dispatch }>
            {children}
        </InteractivePanelContextContext.Provider>
    );
};

export const useInteractivePanelContext = () => {
    const context = useContext(InteractivePanelContextContext);
    if (!context) {
        throw new Error('useInteractivePanelContext must be used within a InteractivePanelContextProvider');
    }
    return context;
};
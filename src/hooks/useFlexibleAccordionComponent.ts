import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveListWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveListWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveListWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveListWrapperContext = createContext<{
    state: InteractiveListWrapperState;
    dispatch: React.Dispatch<InteractiveListWrapperAction>;
} | undefined>(undefined);

const InteractiveListWrapperReducer = (state: InteractiveListWrapperState, action: InteractiveListWrapperAction): InteractiveListWrapperState => {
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

export const InteractiveListWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveListWrapperReducer, initialState);

    return (
        <InteractiveListWrapperContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveListWrapperContext.Provider>
    );
};

export const useInteractiveListWrapper = () => {
    const context = useContext(InteractiveListWrapperContext);
    if (!context) {
        throw new Error('useInteractiveListWrapper must be used within a InteractiveListWrapperProvider');
    }
    return context;
};
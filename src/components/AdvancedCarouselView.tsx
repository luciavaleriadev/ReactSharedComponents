import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveDropdownElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveDropdownElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveDropdownElementState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveDropdownElementContext = createContext<{
    state: InteractiveDropdownElementState;
    dispatch: React.Dispatch<InteractiveDropdownElementAction>;
} | undefined>(undefined);

const InteractiveDropdownElementReducer = (state: InteractiveDropdownElementState, action: InteractiveDropdownElementAction): InteractiveDropdownElementState => {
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

export const InteractiveDropdownElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveDropdownElementReducer, initialState);

    return (
        <InteractiveDropdownElementContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveDropdownElementContext.Provider>
    );
};

export const useInteractiveDropdownElement = () => {
    const context = useContext(InteractiveDropdownElementContext);
    if (!context) {
        throw new Error('useInteractiveDropdownElement must be used within a InteractiveDropdownElementProvider');
    }
    return context;
};
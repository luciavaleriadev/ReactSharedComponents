import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicDropdownContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicDropdownContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicDropdownContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicDropdownContainerContext = createContext<{
    state: DynamicDropdownContainerState;
    dispatch: React.Dispatch<DynamicDropdownContainerAction>;
} | undefined>(undefined);

const DynamicDropdownContainerReducer = (state: DynamicDropdownContainerState, action: DynamicDropdownContainerAction): DynamicDropdownContainerState => {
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

export const DynamicDropdownContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicDropdownContainerReducer, initialState);

    return (
        <DynamicDropdownContainerContext.Provider value={ state, dispatch }>
            {children}
        </DynamicDropdownContainerContext.Provider>
    );
};

export const useDynamicDropdownContainer = () => {
    const context = useContext(DynamicDropdownContainerContext);
    if (!context) {
        throw new Error('useDynamicDropdownContainer must be used within a DynamicDropdownContainerProvider');
    }
    return context;
};
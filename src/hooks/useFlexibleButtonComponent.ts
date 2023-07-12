import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface DynamicAccordionWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface DynamicAccordionWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: DynamicAccordionWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const DynamicAccordionWrapperContext = createContext<{
    state: DynamicAccordionWrapperState;
    dispatch: React.Dispatch<DynamicAccordionWrapperAction>;
} | undefined>(undefined);

const DynamicAccordionWrapperReducer = (state: DynamicAccordionWrapperState, action: DynamicAccordionWrapperAction): DynamicAccordionWrapperState => {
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

export const DynamicAccordionWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(DynamicAccordionWrapperReducer, initialState);

    return (
        <DynamicAccordionWrapperContext.Provider value={ state, dispatch }>
            {children}
        </DynamicAccordionWrapperContext.Provider>
    );
};

export const useDynamicAccordionWrapper = () => {
    const context = useContext(DynamicAccordionWrapperContext);
    if (!context) {
        throw new Error('useDynamicAccordionWrapper must be used within a DynamicAccordionWrapperProvider');
    }
    return context;
};
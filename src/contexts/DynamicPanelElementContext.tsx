import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomAccordionWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomAccordionWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomAccordionWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomAccordionWrapperContext = createContext<{
    state: CustomAccordionWrapperState;
    dispatch: React.Dispatch<CustomAccordionWrapperAction>;
} | undefined>(undefined);

const CustomAccordionWrapperReducer = (state: CustomAccordionWrapperState, action: CustomAccordionWrapperAction): CustomAccordionWrapperState => {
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

export const CustomAccordionWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomAccordionWrapperReducer, initialState);

    return (
        <CustomAccordionWrapperContext.Provider value={ state, dispatch }>
            {children}
        </CustomAccordionWrapperContext.Provider>
    );
};

export const useCustomAccordionWrapper = () => {
    const context = useContext(CustomAccordionWrapperContext);
    if (!context) {
        throw new Error('useCustomAccordionWrapper must be used within a CustomAccordionWrapperProvider');
    }
    return context;
};
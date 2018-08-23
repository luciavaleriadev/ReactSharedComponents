import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomDropdownContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomDropdownContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomDropdownContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomDropdownContextContext = createContext<{
    state: CustomDropdownContextState;
    dispatch: React.Dispatch<CustomDropdownContextAction>;
} | undefined>(undefined);

const CustomDropdownContextReducer = (state: CustomDropdownContextState, action: CustomDropdownContextAction): CustomDropdownContextState => {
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

export const CustomDropdownContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomDropdownContextReducer, initialState);

    return (
        <CustomDropdownContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomDropdownContextContext.Provider>
    );
};

export const useCustomDropdownContext = () => {
    const context = useContext(CustomDropdownContextContext);
    if (!context) {
        throw new Error('useCustomDropdownContext must be used within a CustomDropdownContextProvider');
    }
    return context;
};
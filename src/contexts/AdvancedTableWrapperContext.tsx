import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomDropdownProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomDropdownProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomDropdownProviderState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomDropdownProviderContext = createContext<{
    state: CustomDropdownProviderState;
    dispatch: React.Dispatch<CustomDropdownProviderAction>;
} | undefined>(undefined);

const CustomDropdownProviderReducer = (state: CustomDropdownProviderState, action: CustomDropdownProviderAction): CustomDropdownProviderState => {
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

export const CustomDropdownProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomDropdownProviderReducer, initialState);

    return (
        <CustomDropdownProviderContext.Provider value={ state, dispatch }>
            {children}
        </CustomDropdownProviderContext.Provider>
    );
};

export const useCustomDropdownProvider = () => {
    const context = useContext(CustomDropdownProviderContext);
    if (!context) {
        throw new Error('useCustomDropdownProvider must be used within a CustomDropdownProviderProvider');
    }
    return context;
};
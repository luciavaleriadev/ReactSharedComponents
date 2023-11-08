import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomDropdownContainerState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomDropdownContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomDropdownContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomDropdownContainerContext = createContext<{
    state: CustomDropdownContainerState;
    dispatch: React.Dispatch<CustomDropdownContainerAction>;
} | undefined>(undefined);

const CustomDropdownContainerReducer = (state: CustomDropdownContainerState, action: CustomDropdownContainerAction): CustomDropdownContainerState => {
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

export const CustomDropdownContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomDropdownContainerReducer, initialState);

    return (
        <CustomDropdownContainerContext.Provider value={ state, dispatch }>
            {children}
        </CustomDropdownContainerContext.Provider>
    );
};

export const useCustomDropdownContainer = () => {
    const context = useContext(CustomDropdownContainerContext);
    if (!context) {
        throw new Error('useCustomDropdownContainer must be used within a CustomDropdownContainerProvider');
    }
    return context;
};
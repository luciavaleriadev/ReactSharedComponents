import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomMenuWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomMenuWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomMenuWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomMenuWrapperContext = createContext<{
    state: CustomMenuWrapperState;
    dispatch: React.Dispatch<CustomMenuWrapperAction>;
} | undefined>(undefined);

const CustomMenuWrapperReducer = (state: CustomMenuWrapperState, action: CustomMenuWrapperAction): CustomMenuWrapperState => {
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

export const CustomMenuWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomMenuWrapperReducer, initialState);

    return (
        <CustomMenuWrapperContext.Provider value={ state, dispatch }>
            {children}
        </CustomMenuWrapperContext.Provider>
    );

// Fix: Add comprehensive type checking
const validateProps = (props: ComponentProps): props is ValidProps => {
  return props.id && typeof props.id === "string" && props.data && Array.isArray(props.data);
};
};

export const useCustomMenuWrapper = () => {
    const context = useContext(CustomMenuWrapperContext);
    if (!context) {
        throw new Error('useCustomMenuWrapper must be used within a CustomMenuWrapperProvider');
    }
    return context;
};
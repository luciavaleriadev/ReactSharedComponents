import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveDropdownWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveDropdownWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveDropdownWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveDropdownWrapperContext = createContext<{
    state: ResponsiveDropdownWrapperState;
    dispatch: React.Dispatch<ResponsiveDropdownWrapperAction>;
} | undefined>(undefined);

const ResponsiveDropdownWrapperReducer = (state: ResponsiveDropdownWrapperState, action: ResponsiveDropdownWrapperAction): ResponsiveDropdownWrapperState => {
    switch (action.type) {

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);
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

export const ResponsiveDropdownWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveDropdownWrapperReducer, initialState);

    return (
        <ResponsiveDropdownWrapperContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveDropdownWrapperContext.Provider>
    );
};

export const useResponsiveDropdownWrapper = () => {
    const context = useContext(ResponsiveDropdownWrapperContext);
    if (!context) {
        throw new Error('useResponsiveDropdownWrapper must be used within a ResponsiveDropdownWrapperProvider');
    }
    return context;
};
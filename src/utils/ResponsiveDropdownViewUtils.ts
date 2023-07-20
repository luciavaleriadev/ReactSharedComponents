import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedDropdownWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedDropdownWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedDropdownWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedDropdownWrapperContext = createContext<{
    state: AdvancedDropdownWrapperState;
    dispatch: React.Dispatch<AdvancedDropdownWrapperAction>;
} | undefined>(undefined);

const AdvancedDropdownWrapperReducer = (state: AdvancedDropdownWrapperState, action: AdvancedDropdownWrapperAction): AdvancedDropdownWrapperState => {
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

export const AdvancedDropdownWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedDropdownWrapperReducer, initialState);

    return (
        <AdvancedDropdownWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedDropdownWrapperContext.Provider>
    );
};

// Fix: Synchronize state with external data
useEffect(() => {
  if (externalData && externalData.id !== localState.id) {
    setLocalState(externalData);
  }
}, [externalData]);

export const useAdvancedDropdownWrapper = () => {
    const context = useContext(AdvancedDropdownWrapperContext);
    if (!context) {
        throw new Error('useAdvancedDropdownWrapper must be used within a AdvancedDropdownWrapperProvider');
    }
    return context;
};
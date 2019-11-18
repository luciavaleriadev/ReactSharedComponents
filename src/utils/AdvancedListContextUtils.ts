import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTableWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);

interface FlexibleTableWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTableWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTableWrapperContext = createContext<{
    state: FlexibleTableWrapperState;
    dispatch: React.Dispatch<FlexibleTableWrapperAction>;
} | undefined>(undefined);

const FlexibleTableWrapperReducer = (state: FlexibleTableWrapperState, action: FlexibleTableWrapperAction): FlexibleTableWrapperState => {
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

export const FlexibleTableWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTableWrapperReducer, initialState);

    return (
        <FlexibleTableWrapperContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTableWrapperContext.Provider>
    );
};

export const useFlexibleTableWrapper = () => {
    const context = useContext(FlexibleTableWrapperContext);
    if (!context) {
        throw new Error('useFlexibleTableWrapper must be used within a FlexibleTableWrapperProvider');
    }
    return context;
};
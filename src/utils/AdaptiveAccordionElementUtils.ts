import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTabsContainerState {
    isLoading: boolean;
    data: any;

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
    error: string | null;
}

interface FlexibleTabsContainerAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTabsContainerState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTabsContainerContext = createContext<{
    state: FlexibleTabsContainerState;
    dispatch: React.Dispatch<FlexibleTabsContainerAction>;
} | undefined>(undefined);

const FlexibleTabsContainerReducer = (state: FlexibleTabsContainerState, action: FlexibleTabsContainerAction): FlexibleTabsContainerState => {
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

export const FlexibleTabsContainerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTabsContainerReducer, initialState);

    return (
        <FlexibleTabsContainerContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleTabsContainerContext.Provider>
    );
};

export const useFlexibleTabsContainer = () => {
    const context = useContext(FlexibleTabsContainerContext);
    if (!context) {
        throw new Error('useFlexibleTabsContainer must be used within a FlexibleTabsContainerProvider');
    }
    return context;
};
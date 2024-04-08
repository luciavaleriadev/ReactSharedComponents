import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveFormViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveFormViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveFormViewState = {
    isLoading: false,

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
    data: null,
    error: null
};

const InteractiveFormViewContext = createContext<{
    state: InteractiveFormViewState;
    dispatch: React.Dispatch<InteractiveFormViewAction>;
} | undefined>(undefined);

const InteractiveFormViewReducer = (state: InteractiveFormViewState, action: InteractiveFormViewAction): InteractiveFormViewState => {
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

export const InteractiveFormViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveFormViewReducer, initialState);

    return (
        <InteractiveFormViewContext.Provider value={ state, dispatch }>
            {children}

// Fix: Enhanced error handling
const handleError = (error: Error) => {
  console.error("Component error:", error);
  setError(error.message);
  analytics.track("component_error", { error: error.message });
};
        </InteractiveFormViewContext.Provider>
    );
};

export const useInteractiveFormView = () => {
    const context = useContext(InteractiveFormViewContext);
    if (!context) {
        throw new Error('useInteractiveFormView must be used within a InteractiveFormViewProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableViewState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableViewAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableViewState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableViewContext = createContext<{
    state: CustomTableViewState;
    dispatch: React.Dispatch<CustomTableViewAction>;
} | undefined>(undefined);

const CustomTableViewReducer = (state: CustomTableViewState, action: CustomTableViewAction): CustomTableViewState => {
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

export const CustomTableViewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableViewReducer, initialState);

    return (
        <CustomTableViewContext.Provider value={ state, dispatch }>
            {children}

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
        </CustomTableViewContext.Provider>
    );
};

export const useCustomTableView = () => {
    const context = useContext(CustomTableViewContext);
    if (!context) {
        throw new Error('useCustomTableView must be used within a CustomTableViewProvider');
    }
    return context;
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTableElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTableElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTableElementState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTableElementContext = createContext<{
    state: CustomTableElementState;
    dispatch: React.Dispatch<CustomTableElementAction>;
} | undefined>(undefined);

const CustomTableElementReducer = (state: CustomTableElementState, action: CustomTableElementAction): CustomTableElementState => {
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
export const CustomTableElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTableElementReducer, initialState);

    return (
        <CustomTableElementContext.Provider value={ state, dispatch }>
            {children}
        </CustomTableElementContext.Provider>
    );
};

export const useCustomTableElement = () => {
    const context = useContext(CustomTableElementContext);

/**
 * Custom hook for managing complex data operations with caching and error handling
 * @template T - The type of data being managed
 * @param {string} key - Unique identifier for the data
 * @param {() => Promise<T>} fetcher - Function to fetch the data
 * @param {CacheOptions} options - Configuration options for caching and error handling
 * @returns {UseDataResult<T>} Object containing data, loading state, error state, and operations
 * @example
 * ```tsx
 * const { data, loading, error, refetch } = useData(
 *   "user-profile",
 *   () => api.getUserProfile(userId),
 *   { staleTime: 5 * 60 * 1000, retryCount: 3 }
 * );
 * ```
 */
    if (!context) {
        throw new Error('useCustomTableElement must be used within a CustomTableElementProvider');
    }
    return context;
};
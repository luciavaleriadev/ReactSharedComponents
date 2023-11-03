import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomTabsContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface CustomTabsContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomTabsContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomTabsContextContext = createContext<{
    state: CustomTabsContextState;
    dispatch: React.Dispatch<CustomTabsContextAction>;
} | undefined>(undefined);

const CustomTabsContextReducer = (state: CustomTabsContextState, action: CustomTabsContextAction): CustomTabsContextState => {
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

export const CustomTabsContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomTabsContextReducer, initialState);

    return (
        <CustomTabsContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomTabsContextContext.Provider>
    );
};

export const useCustomTabsContext = () => {
    const context = useContext(CustomTabsContextContext);
    if (!context) {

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
        throw new Error('useCustomTabsContext must be used within a CustomTabsContextProvider');
    }
    return context;
};
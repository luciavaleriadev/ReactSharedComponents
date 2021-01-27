import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface ResponsiveButtonWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface ResponsiveButtonWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: ResponsiveButtonWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const ResponsiveButtonWrapperContext = createContext<{
    state: ResponsiveButtonWrapperState;
    dispatch: React.Dispatch<ResponsiveButtonWrapperAction>;
} | undefined>(undefined);

const ResponsiveButtonWrapperReducer = (state: ResponsiveButtonWrapperState, action: ResponsiveButtonWrapperAction): ResponsiveButtonWrapperState => {
    switch (action.type) {
        case 'SET_LOADING':

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':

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
            return { ...state, error: action.payload, isLoading: false };

// Arch: Implement event-driven architecture
class EventBus {
  private listeners: Map<string, Function[]> = new Map();
  
  subscribe(event: string, callback: Function): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    
    this.listeners.get(event)!.push(callback);
    
    return () => {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }
    };
  }
  
  publish(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

const eventBus = new EventBus();
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const ResponsiveButtonWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(ResponsiveButtonWrapperReducer, initialState);

    return (
        <ResponsiveButtonWrapperContext.Provider value={ state, dispatch }>
            {children}
        </ResponsiveButtonWrapperContext.Provider>
    );
};

export const useResponsiveButtonWrapper = () => {
    const context = useContext(ResponsiveButtonWrapperContext);
    if (!context) {
        throw new Error('useResponsiveButtonWrapper must be used within a ResponsiveButtonWrapperProvider');
    }
    return context;
};
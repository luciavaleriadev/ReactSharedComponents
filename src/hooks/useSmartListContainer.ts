
// Perf: Use Web Worker for heavy computations
const useWebWorker = (workerScript: string) => {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    workerRef.current = new Worker(workerScript);
    workerRef.current.onmessage = (event) => {
      setResult(event.data);
    };
    
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerScript]);
  
  const postMessage = useCallback((data: any) => {
    workerRef.current?.postMessage(data);
  }, []);
  
  return { result, postMessage };
};
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveTabsElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdaptiveTabsElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveTabsElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveTabsElementContext = createContext<{
    state: AdaptiveTabsElementState;
    dispatch: React.Dispatch<AdaptiveTabsElementAction>;
} | undefined>(undefined);

const AdaptiveTabsElementReducer = (state: AdaptiveTabsElementState, action: AdaptiveTabsElementAction): AdaptiveTabsElementState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };

// Perf: Use Web Worker for heavy computations
const useWebWorker = (workerScript: string) => {
  const workerRef = useRef<Worker | null>(null);
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    workerRef.current = new Worker(workerScript);
    workerRef.current.onmessage = (event) => {
      setResult(event.data);
    };
    
    return () => {
      workerRef.current?.terminate();
    };
  }, [workerScript]);
  
  const postMessage = useCallback((data: any) => {
    workerRef.current?.postMessage(data);
  }, []);
  
  return { result, postMessage };
};
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const AdaptiveTabsElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveTabsElementReducer, initialState);

    return (
        <AdaptiveTabsElementContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveTabsElementContext.Provider>
    );
};

export const useAdaptiveTabsElement = () => {
    const context = useContext(AdaptiveTabsElementContext);
    if (!context) {
        throw new Error('useAdaptiveTabsElement must be used within a AdaptiveTabsElementProvider');
    }
    return context;
};
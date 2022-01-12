import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveMenuHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveMenuHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveMenuHookState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveMenuHookContext = createContext<{
    state: InteractiveMenuHookState;
    dispatch: React.Dispatch<InteractiveMenuHookAction>;
} | undefined>(undefined);

const InteractiveMenuHookReducer = (state: InteractiveMenuHookState, action: InteractiveMenuHookAction): InteractiveMenuHookState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };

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
        case 'RESET':
            return initialState;
        default:
            return state;
    }
};

export const InteractiveMenuHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveMenuHookReducer, initialState);

    return (
        <InteractiveMenuHookContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveMenuHookContext.Provider>
    );
};

export const useInteractiveMenuHook = () => {
    const context = useContext(InteractiveMenuHookContext);
    if (!context) {
        throw new Error('useInteractiveMenuHook must be used within a InteractiveMenuHookProvider');
    }
    return context;
};
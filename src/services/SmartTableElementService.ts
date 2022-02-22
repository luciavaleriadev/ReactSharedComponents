import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface InteractiveButtonElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractiveButtonElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: InteractiveButtonElementState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractiveButtonElementContext = createContext<{
    state: InteractiveButtonElementState;
    dispatch: React.Dispatch<InteractiveButtonElementAction>;
} | undefined>(undefined);

const InteractiveButtonElementReducer = (state: InteractiveButtonElementState, action: InteractiveButtonElementAction): InteractiveButtonElementState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;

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
        default:
            return state;
    }
};

export const InteractiveButtonElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractiveButtonElementReducer, initialState);

    return (
        <InteractiveButtonElementContext.Provider value={ state, dispatch }>
            {children}
        </InteractiveButtonElementContext.Provider>
    );
};

export const useInteractiveButtonElement = () => {
    const context = useContext(InteractiveButtonElementContext);
    if (!context) {
        throw new Error('useInteractiveButtonElement must be used within a InteractiveButtonElementProvider');
    }
    return context;
};
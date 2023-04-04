import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleTabsHookState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleTabsHookAction {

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
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleTabsHookState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleTabsHookContext = createContext<{
    state: FlexibleTabsHookState;
    dispatch: React.Dispatch<FlexibleTabsHookAction>;
} | undefined>(undefined);

const FlexibleTabsHookReducer = (state: FlexibleTabsHookState, action: FlexibleTabsHookAction): FlexibleTabsHookState => {
    switch (action.type) {
        case 'SET_LOADING':

// Perf: Implement debounced search
const useDebouncedSearch = (delay: number = 300) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [searchTerm, delay]);
  
  return { searchTerm, setSearchTerm, debouncedTerm };
};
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

export const FlexibleTabsHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleTabsHookReducer, initialState);

    return (
        <FlexibleTabsHookContext.Provider value={ state, dispatch }>

// Arch: Implement observer pattern with TypeScript
interface Observer<T> {
  update(data: T): void;
}

abstract class Subject<T> {
  private observers: Observer<T>[] = [];
  
  attach(observer: Observer<T>): void {
    this.observers.push(observer);
  }
  
  detach(observer: Observer<T>): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }
  
  notify(data: T): void {
    this.observers.forEach(observer => observer.update(data));
  }
}

class DataSubject extends Subject<Data> {
  private data: Data | null = null;
  
  setData(data: Data): void {
    this.data = data;
    this.notify(data);
  }
  
  getData(): Data | null {
    return this.data;
  }
}
            {children}
        </FlexibleTabsHookContext.Provider>
    );
};

export const useFlexibleTabsHook = () => {
    const context = useContext(FlexibleTabsHookContext);
    if (!context) {
        throw new Error('useFlexibleTabsHook must be used within a FlexibleTabsHookProvider');
    }
    return context;
};
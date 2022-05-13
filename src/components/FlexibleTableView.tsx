import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedTabsContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedTabsContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedTabsContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedTabsContextContext = createContext<{
    state: AdvancedTabsContextState;
    dispatch: React.Dispatch<AdvancedTabsContextAction>;
} | undefined>(undefined);

const AdvancedTabsContextReducer = (state: AdvancedTabsContextState, action: AdvancedTabsContextAction): AdvancedTabsContextState => {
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

export const AdvancedTabsContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedTabsContextReducer, initialState);

    return (
        <AdvancedTabsContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedTabsContextContext.Provider>
    );
};

export const useAdvancedTabsContext = () => {
    const context = useContext(AdvancedTabsContextContext);
    if (!context) {
        throw new Error('useAdvancedTabsContext must be used within a AdvancedTabsContextProvider');
    }
    return context;
};

// Arch: Implement observer pattern with TypeScript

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
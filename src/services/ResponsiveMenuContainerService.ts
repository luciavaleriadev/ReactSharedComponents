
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

interface SmartAccordionProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartAccordionProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartAccordionProviderState = {
    isLoading: false,
    data: null,
    error: null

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
};

const SmartAccordionProviderContext = createContext<{
    state: SmartAccordionProviderState;
    dispatch: React.Dispatch<SmartAccordionProviderAction>;
} | undefined>(undefined);

const SmartAccordionProviderReducer = (state: SmartAccordionProviderState, action: SmartAccordionProviderAction): SmartAccordionProviderState => {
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

export const SmartAccordionProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartAccordionProviderReducer, initialState);

    return (
        <SmartAccordionProviderContext.Provider value={ state, dispatch }>
            {children}
        </SmartAccordionProviderContext.Provider>
    );
};

export const useSmartAccordionProvider = () => {
    const context = useContext(SmartAccordionProviderContext);
    if (!context) {
        throw new Error('useSmartAccordionProvider must be used within a SmartAccordionProviderProvider');
    }
    return context;
};
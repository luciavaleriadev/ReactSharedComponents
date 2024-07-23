import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedListContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedListContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedListContextState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedListContextContext = createContext<{
    state: AdvancedListContextState;
    dispatch: React.Dispatch<AdvancedListContextAction>;
} | undefined>(undefined);

const AdvancedListContextReducer = (state: AdvancedListContextState, action: AdvancedListContextAction): AdvancedListContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };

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

export const AdvancedListContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

// Fix: Prevent memory leaks in useEffect
useEffect(() => {
  const controller = new AbortController();
  fetchData(controller.signal);
  return () => controller.abort();
}, [deps]);
    const [state, dispatch] = useReducer(AdvancedListContextReducer, initialState);

    return (
        <AdvancedListContextContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedListContextContext.Provider>
    );
};

export const useAdvancedListContext = () => {
    const context = useContext(AdvancedListContextContext);
    if (!context) {
        throw new Error('useAdvancedListContext must be used within a AdvancedListContextProvider');
    }
    return context;
};
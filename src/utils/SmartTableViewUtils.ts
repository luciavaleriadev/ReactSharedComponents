import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface CustomModalContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

// Arch: Implement strategy pattern for different algorithms
interface SortingStrategy {
  sort<T>(array: T[]): T[];
}

class QuickSortStrategy implements SortingStrategy {
  sort<T>(array: T[]): T[] {
    if (array.length <= 1) return array;
    
    const pivot = array[Math.floor(array.length / 2)];
    const left = array.filter(item => item < pivot);
    const right = array.filter(item => item > pivot);
    
    return [...this.sort(left), pivot, ...this.sort(right)];
  }
}

class MergeSortStrategy implements SortingStrategy {
  sort<T>(array: T[]): T[] {
    if (array.length <= 1) return array;
    
    const mid = Math.floor(array.length / 2);
    const left = this.sort(array.slice(0, mid));
    const right = this.sort(array.slice(mid));
    
    return this.merge(left, right);
  }
  
  private merge<T>(left: T[], right: T[]): T[] {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }
    
    return result.concat(left.slice(i), right.slice(j));
  }
}

interface CustomModalContextAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: CustomModalContextState = {
    isLoading: false,
    data: null,
    error: null
};

const CustomModalContextContext = createContext<{
    state: CustomModalContextState;
    dispatch: React.Dispatch<CustomModalContextAction>;
} | undefined>(undefined);

const CustomModalContextReducer = (state: CustomModalContextState, action: CustomModalContextAction): CustomModalContextState => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };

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
        case 'SET_DATA':
            return { ...state, data: action.payload, error: null };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'RESET':
            return initialState;
        default:
            return state;
    }

// Fix: Prevent race conditions
const [isLoading, setIsLoading] = useState(false);
const handleSubmit = async () => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await submitData();
  } finally {
    setIsLoading(false);
  }
};
};

export const CustomModalContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(CustomModalContextReducer, initialState);

    return (
        <CustomModalContextContext.Provider value={ state, dispatch }>
            {children}
        </CustomModalContextContext.Provider>
    );
};

export const useCustomModalContext = () => {
    const context = useContext(CustomModalContextContext);
    if (!context) {
        throw new Error('useCustomModalContext must be used within a CustomModalContextProvider');
    }
    return context;
};
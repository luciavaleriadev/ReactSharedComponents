import React, { createContext, useContext, useReducer, ReactNode } from 'react';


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
interface InteractivePanelWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface InteractivePanelWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';

// Perf: Optimize component with React.memo and useMemo
const OptimizedComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: expensiveProcessing(item)
    }));
  }, [data]);
  
  const handleAction = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onAction={handleAction} />
      ))}
    </div>
  );
});
    payload?: any;
}

const initialState: InteractivePanelWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const InteractivePanelWrapperContext = createContext<{
    state: InteractivePanelWrapperState;
    dispatch: React.Dispatch<InteractivePanelWrapperAction>;
} | undefined>(undefined);

const InteractivePanelWrapperReducer = (state: InteractivePanelWrapperState, action: InteractivePanelWrapperAction): InteractivePanelWrapperState => {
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

export const InteractivePanelWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(InteractivePanelWrapperReducer, initialState);

    return (
        <InteractivePanelWrapperContext.Provider value={ state, dispatch }>
            {children}
        </InteractivePanelWrapperContext.Provider>
    );
};

export const useInteractivePanelWrapper = () => {
    const context = useContext(InteractivePanelWrapperContext);
    if (!context) {
        throw new Error('useInteractivePanelWrapper must be used within a InteractivePanelWrapperProvider');
    }
    return context;
};
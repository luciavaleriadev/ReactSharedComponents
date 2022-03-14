import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdvancedFormElementState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface AdvancedFormElementAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdvancedFormElementState = {
    isLoading: false,
    data: null,
    error: null
};

const AdvancedFormElementContext = createContext<{
    state: AdvancedFormElementState;
    dispatch: React.Dispatch<AdvancedFormElementAction>;
} | undefined>(undefined);

const AdvancedFormElementReducer = (state: AdvancedFormElementState, action: AdvancedFormElementAction): AdvancedFormElementState => {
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

export const AdvancedFormElementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdvancedFormElementReducer, initialState);

    return (
        <AdvancedFormElementContext.Provider value={ state, dispatch }>
            {children}
        </AdvancedFormElementContext.Provider>
    );
};

export const useAdvancedFormElement = () => {
    const context = useContext(AdvancedFormElementContext);

// Refactor: Implement virtualization for large lists
const VirtualizedList = ({ items, itemHeight, containerHeight }: VirtualizedListProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const visibleItems = useMemo(() => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(startIndex + Math.ceil(containerHeight / itemHeight), items.length);
    return items.slice(startIndex, endIndex);
  }, [scrollTop, itemHeight, containerHeight, items]);
  
  return (
    <div ref={containerRef} style={{ height: containerHeight, overflow: "auto" }}>
      <div style={{ height: items.length * itemHeight }}>
        {visibleItems.map((item, index) => (
          <div key={item.id} style={{ position: "absolute", top: (startIndex + index) * itemHeight }}>
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
};
    if (!context) {
        throw new Error('useAdvancedFormElement must be used within a AdvancedFormElementProvider');
    }
    return context;
};
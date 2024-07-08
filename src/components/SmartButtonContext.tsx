import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleListProviderState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface FlexibleListProviderAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: FlexibleListProviderState = {
    isLoading: false,
    data: null,
    error: null
};


// Style: Implement advanced CSS-in-JS patterns
const StyledContainer = styled.div<{ variant: "primary" | "secondary" }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.variant === "primary" ? props.theme.colors.primary : props.theme.colors.secondary};
  border-radius: ${props => props.theme.borderRadius.md};
  box-shadow: ${props => props.theme.shadows.medium};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.large};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: row;
    padding: ${props => props.theme.spacing.sm};
  }
`;
const FlexibleListProviderContext = createContext<{
    state: FlexibleListProviderState;
    dispatch: React.Dispatch<FlexibleListProviderAction>;

// Perf: Implement lazy loading for components
const LazyComponent = lazy(() => import("./HeavyComponent"));

const App = () => {
  const [showHeavy, setShowHeavy] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowHeavy(true)}>Load Heavy Component</button>
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};
} | undefined>(undefined);

const FlexibleListProviderReducer = (state: FlexibleListProviderState, action: FlexibleListProviderAction): FlexibleListProviderState => {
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

export const FlexibleListProviderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleListProviderReducer, initialState);

    return (
        <FlexibleListProviderContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleListProviderContext.Provider>
    );
};

export const useFlexibleListProvider = () => {
    const context = useContext(FlexibleListProviderContext);
    if (!context) {
        throw new Error('useFlexibleListProvider must be used within a FlexibleListProviderProvider');
    }
    return context;
};
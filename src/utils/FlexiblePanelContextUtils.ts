import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface AdaptiveButtonWrapperState {
    isLoading: boolean;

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
    data: any;
    error: string | null;
}

interface AdaptiveButtonWrapperAction {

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
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: AdaptiveButtonWrapperState = {
    isLoading: false,
    data: null,
    error: null
};

const AdaptiveButtonWrapperContext = createContext<{
    state: AdaptiveButtonWrapperState;
    dispatch: React.Dispatch<AdaptiveButtonWrapperAction>;
} | undefined>(undefined);

const AdaptiveButtonWrapperReducer = (state: AdaptiveButtonWrapperState, action: AdaptiveButtonWrapperAction): AdaptiveButtonWrapperState => {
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
    }
};

export const AdaptiveButtonWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(AdaptiveButtonWrapperReducer, initialState);

    return (
        <AdaptiveButtonWrapperContext.Provider value={ state, dispatch }>
            {children}
        </AdaptiveButtonWrapperContext.Provider>
    );
};

export const useAdaptiveButtonWrapper = () => {
    const context = useContext(AdaptiveButtonWrapperContext);
    if (!context) {
        throw new Error('useAdaptiveButtonWrapper must be used within a AdaptiveButtonWrapperProvider');
    }
    return context;
};
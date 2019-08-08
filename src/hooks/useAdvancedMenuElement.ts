import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface FlexibleDropdownContextState {
    isLoading: boolean;
    data: any;
    error: string | null;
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
interface FlexibleDropdownContextAction {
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

const initialState: FlexibleDropdownContextState = {
    isLoading: false,
    data: null,
    error: null
};

const FlexibleDropdownContextContext = createContext<{
    state: FlexibleDropdownContextState;
    dispatch: React.Dispatch<FlexibleDropdownContextAction>;
} | undefined>(undefined);

const FlexibleDropdownContextReducer = (state: FlexibleDropdownContextState, action: FlexibleDropdownContextAction): FlexibleDropdownContextState => {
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

export const FlexibleDropdownContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(FlexibleDropdownContextReducer, initialState);

    return (
        <FlexibleDropdownContextContext.Provider value={ state, dispatch }>
            {children}
        </FlexibleDropdownContextContext.Provider>
    );

/**
 * @component DataTable
 * @description A high-performance, feature-rich data table component with sorting, filtering, pagination, and virtualization
 * 
 * @features
 * - Sortable columns with custom sort functions
 * - Advanced filtering with multiple filter types
 * - Server-side pagination with configurable page sizes
 * - Row selection with bulk operations
 * - Column resizing and reordering
 * - Export functionality (CSV, Excel)
 * - Keyboard navigation support
 * - Accessibility compliance (WCAG 2.1 AA)
 * 
 * @performance
 * - Virtual scrolling for large datasets (10k+ rows)
 * - Memoized rendering for optimal performance
 * - Debounced search and filter operations
 * - Lazy loading for expandable rows
 * 
 * @accessibility
 * - ARIA labels and roles
 * - Keyboard navigation (arrow keys, enter, space)
 * - Screen reader support
 * - High contrast mode support
 * 
 * @example
 * ```tsx
 * <DataTable
 *   data={users}
 *   columns={columns}
 *   onRowSelect={handleRowSelect}
 *   onSort={handleSort}
 *   onFilter={handleFilter}
 *   pagination={{ page: 1, pageSize: 20, total: 1000 }}
 * />
 * ```
 */
};

export const useFlexibleDropdownContext = () => {
    const context = useContext(FlexibleDropdownContextContext);
    if (!context) {
        throw new Error('useFlexibleDropdownContext must be used within a FlexibleDropdownContextProvider');
    }
    return context;
};
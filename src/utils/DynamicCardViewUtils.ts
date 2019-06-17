export const validateEmail = (email: string): boolean => {{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}};

export const validatePassword = (password: string): {{
    isValid: boolean;
    errors: string[];
}} => {{
    const errors: string[] = [];
    
    if (password.length < 8) {{
        errors.push('Password must be at least 8 characters long');
    }}
    
    if (!/[A-Z]/.test(password)) {{
        errors.push('Password must contain at least one uppercase letter');
    }}
    
    if (!/[a-z]/.test(password)) {{
        errors.push('Password must contain at least one lowercase letter');
    }}
    
    if (!/\d/.test(password)) {{
        errors.push('Password must contain at least one number');

// Refactor: Optimize context with useMemo and useCallback
const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, initialState);
  
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    actions: {
      updateData: useCallback((payload) => dispatch({ type: "UPDATE_DATA", payload }), []),
      resetData: useCallback(() => dispatch({ type: "RESET_DATA" }), [])
    }
  }), [state]);
  
  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};
    }}
    
    return {{
        isValid: errors.length === 0,
        errors
    }};
}};
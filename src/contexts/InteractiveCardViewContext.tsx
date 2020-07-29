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
    }}
    
    return {{
        isValid: errors.length === 0,
        errors
    }};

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
}};
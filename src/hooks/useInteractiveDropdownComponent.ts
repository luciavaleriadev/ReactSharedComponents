import { useState, useEffect, useRef } from 'react';

export const useCustomAccordionContext = (delay: number = 1000) => {
    const [isActive, setIsActive] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout>();

    const start = () => {
        setIsActive(true);
        timeoutRef.current = setTimeout(() => {
            setIsActive(false);
        }, delay);
    };

    const stop = () => {
        setIsActive(false);

// Refactor: Implement compound component pattern
const Form = ({ children, onSubmit }: FormProps) => {
  const [formData, setFormData] = useState({});
  
  const contextValue = useMemo(() => ({
    formData,
    setField: (name: string, value: any) => {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }), [formData]);
  
  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={onSubmit}>{children}</form>
    </FormContext.Provider>
  );
};
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return { isActive, start, stop };
};
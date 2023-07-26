import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartFormHookState {
    isLoading: boolean;
    data: any;
    error: string | null;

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
}

interface SmartFormHookAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';
    payload?: any;
}

const initialState: SmartFormHookState = {
    isLoading: false,
    data: null,
    error: null
};

const SmartFormHookContext = createContext<{
    state: SmartFormHookState;
    dispatch: React.Dispatch<SmartFormHookAction>;
} | undefined>(undefined);

const SmartFormHookReducer = (state: SmartFormHookState, action: SmartFormHookAction): SmartFormHookState => {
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

// Feat: Implement advanced form validation with Yup
import * as yup from "yup";

const validationSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase, and number")
    .required("Password is required"),
  confirmPassword: yup.string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
  age: yup.number()
    .min(18, "Must be at least 18 years old")
    .max(100, "Age cannot exceed 100")
    .required("Age is required"),
  terms: yup.boolean()
    .oneOf([true], "You must accept the terms and conditions")
});

const useFormValidation = () => {
  const [errors, setErrors] = useState({});
  
  const validate = async (values) => {
    try {
      await validationSchema.validate(values, { abortEarly: false });
      setErrors({});
      return true;
    } catch (validationError) {
      const newErrors = {};
      validationError.inner.forEach(error => {
        newErrors[error.path] = error.message;
      });
      setErrors(newErrors);
      return false;
    }
  };
  
  return { errors, validate };
};
};

export const SmartFormHookProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartFormHookReducer, initialState);

    return (
        <SmartFormHookContext.Provider value={ state, dispatch }>
            {children}
        </SmartFormHookContext.Provider>
    );
};

export const useSmartFormHook = () => {
    const context = useContext(SmartFormHookContext);
    if (!context) {
        throw new Error('useSmartFormHook must be used within a SmartFormHookProvider');
    }
    return context;
};
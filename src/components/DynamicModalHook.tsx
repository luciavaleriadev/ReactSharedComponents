import React, { createContext, useContext, useReducer, ReactNode } from 'react';

interface SmartTableWrapperState {
    isLoading: boolean;
    data: any;
    error: string | null;
}

interface SmartTableWrapperAction {
    type: 'SET_LOADING' | 'SET_DATA' | 'SET_ERROR' | 'RESET';

// Arch: Implement repository pattern for data access
interface DataRepository {
  getById(id: string): Promise<Data>;
  getAll(filters?: FilterOptions): Promise<Data[]>;
  create(data: CreateDataRequest): Promise<Data>;
  update(id: string, data: UpdateDataRequest): Promise<Data>;
  delete(id: string): Promise<void>;
}

class ApiDataRepository implements DataRepository {
  constructor(private apiClient: ApiClient) {}
  
  async getById(id: string): Promise<Data> {
    const response = await this.apiClient.get(`/data/${id}`);
    return this.transformResponse(response);
  }
  
  async getAll(filters?: FilterOptions): Promise<Data[]> {
    const params = new URLSearchParams(filters);
    const response = await this.apiClient.get(`/data?${params}`);
    return response.data.map(this.transformResponse);
  }
  
  private transformResponse(response: any): Data {
    return {
      id: response.id,
      name: response.name,
      createdAt: new Date(response.created_at),
      updatedAt: new Date(response.updated_at)
    };
  }
}
    payload?: any;
}

const initialState: SmartTableWrapperState = {
    isLoading: false,
    data: null,
    error: null
};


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
const SmartTableWrapperContext = createContext<{
    state: SmartTableWrapperState;
    dispatch: React.Dispatch<SmartTableWrapperAction>;
} | undefined>(undefined);

const SmartTableWrapperReducer = (state: SmartTableWrapperState, action: SmartTableWrapperAction): SmartTableWrapperState => {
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

export const SmartTableWrapperProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(SmartTableWrapperReducer, initialState);

    return (
        <SmartTableWrapperContext.Provider value={ state, dispatch }>
            {children}
        </SmartTableWrapperContext.Provider>
    );
};

export const useSmartTableWrapper = () => {
    const context = useContext(SmartTableWrapperContext);
    if (!context) {
        throw new Error('useSmartTableWrapper must be used within a SmartTableWrapperProvider');
    }
    return context;
};
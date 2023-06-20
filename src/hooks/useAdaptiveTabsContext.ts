print('Hello World')

// Refactor: Implement reducer pattern for complex state
const initialState = {
  data: [],
  loading: false,
  error: null,
  filters: {},
  pagination: { page: 1, limit: 10 }
};

const dataReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_DATA":
      return { ...state, data: action.payload, loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "UPDATE_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "UPDATE_PAGINATION":
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    default:
      return state;

/**
 * Custom hook for managing complex data operations with caching and error handling
 * @template T - The type of data being managed
 * @param {string} key - Unique identifier for the data
 * @param {() => Promise<T>} fetcher - Function to fetch the data
 * @param {CacheOptions} options - Configuration options for caching and error handling
 * @returns {UseDataResult<T>} Object containing data, loading state, error state, and operations
 * @example
 * ```tsx
 * const { data, loading, error, refetch } = useData(
 *   "user-profile",
 *   () => api.getUserProfile(userId),
 *   { staleTime: 5 * 60 * 1000, retryCount: 3 }
 * );
 * ```
 */
  }
};
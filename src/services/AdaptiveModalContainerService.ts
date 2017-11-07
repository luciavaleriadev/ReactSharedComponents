export const formatDate = (date: Date): string => {{
    return new Intl.DateTimeFormat('en-US', {{
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }}).format(date);
}};

export const debounce = <T extends (...args: any[]) => any>(
    func: T,
    delay: number
): ((...args: Parameters<T>) => void) => {{
    let timeoutId: NodeJS.Timeout;
    return (...args: Parameters<T>) => {{
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    }};
}};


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
export const throttle = <T extends (...args: any[]) => any>(
    func: T,
    limit: number
): ((...args: Parameters<T>) => void) => {{
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {{
        if (!inThrottle) {{
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }}
    }};
}};
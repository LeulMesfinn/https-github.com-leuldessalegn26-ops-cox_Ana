import * as React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
  }

  public state: any = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): any {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    const props = this as any;
    const { children } = props.props;
    if (this.state.hasError) {
      let errorMessage = 'Something went wrong. Please try again later.';
      
      try {
        // Check if error message is JSON (FirestoreErrorInfo)
        const parsedError = JSON.parse(this.state.error?.message || '');
        if (parsedError.error) {
          errorMessage = `Firestore Error: ${parsedError.error} during ${parsedError.operationType} on ${parsedError.path}`;
        }
      } catch (e) {
        // Not a JSON error message, use standard error message
        errorMessage = this.state.error?.message || errorMessage;
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-color)] text-[var(--text-color)] p-6">
          <div className="max-w-md w-full bg-[var(--bg-color)] border border-[var(--border-color)] p-8 rounded-lg shadow-xl text-center">
            <h2 className="text-2xl font-black mb-4 uppercase tracking-tighter text-brand-red">Application Error</h2>
            <p className="text-[var(--muted-text)] mb-6">{errorMessage}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-brand-red text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return children;
  }
}

export default ErrorBoundary;

// shared/components/ErrorBoundary.jsx
import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // Production-da burada Sentry.captureException(error, { extra: info }) çağırılır
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    this.props.onReset?.(); // FormPage-dən reset funksiyası ötürülə bilər
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="error-boundary">
        <div className="error-boundary-card">
          <div className="error-boundary-icon">⚠️</div>
          <h2 className="error-boundary-title">Something went wrong</h2>
          <p className="error-boundary-msg">
            An unexpected error occurred. Your progress may be saved.
          </p>
          {import.meta.env.DEV && (
            <pre className="error-boundary-detail">
              {this.state.error?.message}
            </pre>
          )}
          <button className="btn btn-next" onClick={this.handleReset}>
            Try Again
          </button>
        </div>
      </div>
    );
  }
}
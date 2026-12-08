import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'An unexpected rendering error occurred.' };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, message: '' });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="content-card empty-state" role="alert">
          <h3>Could not load this view</h3>
          <p>{this.state.message}</p>
          <div className="tool-actions">
            <button
              type="button"
              className="button button-outline"
              onClick={() => this.setState({ hasError: false, message: '' })}
            >
              Try again
            </button>
            {this.props.onResetHome && (
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  this.props.onResetHome();
                }}
              >
                Back to Overview
              </button>
            )}
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

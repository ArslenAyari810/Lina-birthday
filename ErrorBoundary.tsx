import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Erreur dans le journal :", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-cream p-6 text-center">
          <div className="card max-w-md p-8">
            <p className="font-script text-6xl text-cocoa-2">Oups…</p>
            <p className="mt-3 font-serif text-lg leading-relaxed text-cocoa">
              Une petite erreur s'est glissée dans le journal. Rechargeons la page pour tourner la page.
            </p>
            <button type="button" className="btn btn-primary mt-6" onClick={() => window.location.reload()}>
              Recharger la page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean; message: string };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(err: Error): State {
    return { hasError: true, message: err.message || "Beklenmeyen hata" };
  }

  componentDidCatch(err: Error, info: ErrorInfo) {
    console.error("Uygulama hatası:", err, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-amber-50 p-6 text-center text-amber-950">
          <h1 className="text-lg font-bold">Bir hata oluştu</h1>
          <pre className="max-w-2xl whitespace-pre-wrap text-sm text-left bg-white/80 p-4 rounded-lg border">
            {this.state.message}
          </pre>
          <button
            type="button"
            className="px-4 py-2 bg-[#0B1E40] text-white rounded-lg"
            onClick={() => this.setState({ hasError: false, message: "" })}
          >
            Yeniden dene
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

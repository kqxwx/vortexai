import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode };
type State = { failed: boolean };
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo): void { console.error("VORTEX AI render error", error, info.componentStack); }
  render(): ReactNode {
    if (this.state.failed) return this.props.fallback ?? <main role="alert" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 24 }}> <section><h1>Something went wrong</h1><p>Reload VORTEX AI to continue.</p><button onClick={() => window.location.reload()}>Reload</button></section></main>;
    return this.props.children;
  }
}

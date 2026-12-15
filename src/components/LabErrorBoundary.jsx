import { Component } from "react";

export default class LabErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error("[lab] experiment crashed:", error);
  }

  render() {
    return this.state.error ? this.props.fallback : this.props.children;
  }
}

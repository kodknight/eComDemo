import * as React from "react";
import { NotFound } from "../NotFound";
import { LuShieldX } from "react-icons/lu";
import { LuEarthLock } from "react-icons/lu";
import { LuFolderLock } from "react-icons/lu";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error: error.message };
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <NotFound title="error" desc={this.state.error}>
          <LuFolderLock />
        </NotFound>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

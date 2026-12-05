import React, { Component, useState } from "react";
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error, info) { console.error(error.message, info.componentStack); }
  render() {
    if (this.state.failed) return <section><p role="alert">The report failed.</p><button onClick={() => this.setState({ failed: false })}>Retry report</button></section>;
    return this.props.children;
  }
}
function Report() {
  const [broken, setBroken] = useState(false);
  if (broken) throw new Error("Practice render failure");
  return <button onClick={() => setBroken(true)}>Simulate report failure</button>;
}
export default function App() { return <main><h1>Study library</h1><Boundary><Report /></Boundary></main>; }

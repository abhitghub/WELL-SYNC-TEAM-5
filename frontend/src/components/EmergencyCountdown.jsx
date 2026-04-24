import React, { Component } from "react";

export default class EmergencyCountdown extends Component {
  constructor() {
    super();
    this.state = { seconds: 10, active: false };
    this.timer = null;
  }

  start = () => {
    if (this.state.active) return;
    this.setState({ active: true, seconds: 10 });

    this.timer = setInterval(() => {
      this.setState((prev) => {
        if (prev.seconds <= 1) {
          clearInterval(this.timer);
          this.props.onTriggered(); // notify parent
          return { seconds: 0, active: false };
        }
        return { seconds: prev.seconds - 1 };
      });
    }, 1000);
  };

  componentWillUnmount() {
    if (this.timer) clearInterval(this.timer);
  }

  render() {
    return (
      <div style={{ marginTop: 16, padding: 12, border: "1px solid #fee2e2", borderRadius: 12 }}>
        <h3>Emergency Trigger (Demo)</h3>
        <p>
          Press start to simulate emergency alert in <b>{this.state.seconds}s</b>
        </p>
        <button onClick={this.start}>Start Emergency Countdown</button>
      </div>
    );
  }
}

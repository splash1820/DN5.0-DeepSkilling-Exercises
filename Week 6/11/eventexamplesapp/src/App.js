import React, { Component } from 'react';
import './App.css';

class CurrencyConvertor extends Component {
  constructor(props) {
    super(props);
    this.state = {
      rupees: '',
      euros: '',
    };
  }

  handleChange = (event) => {
    this.setState({ rupees: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const rupees = Number(this.state.rupees);
    if (Number.isNaN(rupees) || this.state.rupees === '') {
      alert('Please enter a valid rupee amount');
      return;
    }

    const euros = (rupees / 90).toFixed(2);
    this.setState({ euros });
    alert(`Indian Rupees ${rupees} is equal to Euro ${euros}`);
  };

  render() {
    return (
      <div className="section">
        <h2>Currency Convertor</h2>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="rupees">Indian Rupees:</label>
          <input
            id="rupees"
            type="number"
            value={this.state.rupees}
            onChange={this.handleChange}
          />
          <button type="submit">Convert</button>
        </form>
        <p>Euros: {this.state.euros}</p>
      </div>
    );
  }
}

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counter: 0,
    };
  }

  incrementCounter = () => {
    this.setState((prevState) => ({ counter: prevState.counter + 1 }));
  };

  decrementCounter = () => {
    this.setState((prevState) => ({ counter: prevState.counter - 1 }));
  };

  sayHello = () => {
    alert('Hello! This is a static message.');
  };

  sayWelcome = (message) => {
    alert(`Welcome, ${message}`);
  };

  handleClick = (event) => {
    event.preventDefault();
    alert('I was clicked');
  };

  handleIncrement = () => {
    this.incrementCounter();
    this.sayHello();
  };

  render() {
    return (
      <div className="App">
        <h1>Event Examples</h1>

        <div className="section">
          <h2>Counter</h2>
          <p>{this.state.counter}</p>
          <button type="button" onClick={this.handleIncrement}>
            Increment
          </button>
          <button type="button" onClick={this.decrementCounter}>
            Decrement
          </button>
        </div>

        <div className="section">
          <h2>Welcome</h2>
          <button type="button" onClick={() => this.sayWelcome('welcome')}>
            Say Welcome
          </button>
        </div>

        <div className="section">
          <h2>Synthetic Event</h2>
          <button type="button" onClick={this.handleClick}>
            OnPress
          </button>
        </div>

        <CurrencyConvertor />
      </div>
    );
  }
}

export default App;

import React, { Component } from 'react';
import './App.css';
import profileImg from './images/profile.svg';

// App transformed into a class component as required
class App extends Component {
  // Initialize component state with a Person object and control flags
  state = {
    person: {
      fullName: 'khouloud khadhraoui',
      bio: 'Passionate developer who loves building user interfaces and learning new technologies.',
      // Use the local SVG avatar we added in src/images
      imgSrc: profileImg,
      profession: 'Full Stack Developer'
    },
    // Controls whether the profile is shown
    show: false,
    // Seconds elapsed since this component mounted
    elapsed: 0
  };

  // Lifecycle: set up an interval to update elapsed every second
  componentDidMount() {
    // Save the interval id so we can clear it on unmount
    this._interval = setInterval(() => {
      // Update elapsed in state every second
      this.setState(prevState => ({ elapsed: prevState.elapsed + 1 }));
    }, 1000);
  }

  // Lifecycle: clean up interval to avoid memory leaks
  componentWillUnmount() {
    clearInterval(this._interval);
  }

  // Toggle the `show` boolean in state
  toggleShow = () => {
    this.setState(prevState => ({ show: !prevState.show }));
  };

  render() {
    const { person, show, elapsed } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Profile Checkpoint</h1>

          {/* Button to toggle profile visibility */}
          <button className="toggle-btn" onClick={this.toggleShow}>
            {show ? 'Hide Profile' : 'Show Profile'}
          </button>

          {/* Conditionally render the person's profile when `show` is true */}
          {show && (
            <div className="profile-card">
              <img className="avatar" src={person.imgSrc} alt={person.fullName} />
              <div className="profile-body">
                <h2 className="name">{person.fullName}</h2>
                <h4 className="profession">{person.profession}</h4>
                <p className="bio">{person.bio}</p>
              </div>
            </div>
          )}

          {/* Display elapsed seconds since mount using the component lifecycle */}
          <div className="elapsed">
            <small>Seconds since component mounted: {elapsed} s</small>
          </div>
        </header>
      </div>
    );
  }
}

export default App;

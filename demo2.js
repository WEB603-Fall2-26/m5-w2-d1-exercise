class Reservation extends React.Component {
  state = { isGoing: true, numberOfGuests: 2 };

  handleInputChange = (event) => {
    const { name, type, checked, value } = event.target;
    this.setState({ [name]: type === 'checkbox' ? checked : value });
  };

  render() {
    return (
      <form onSubmit={(event) => event.preventDefault()}>
        <label>Is going: <input type="checkbox" name="isGoing"
          checked={this.state.isGoing} onChange={this.handleInputChange} /></label>
        <br />
        <label>Number of guests: <input type="number" name="numberOfGuests"
          value={this.state.numberOfGuests} onChange={this.handleInputChange} /></label>
      </form>
    );
  }
}

ReactDOM.render(<Reservation />, document.getElementById("root"));

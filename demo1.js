class NameForm extends React.Component {
  state = { value: '' };

  handleChange = (event) => {
    this.setState({ value: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    alert('A name was submitted: ' + this.state.value);
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>Name: <input value={this.state.value} onChange={this.handleChange} /></label>
        <button type="submit">Submit</button>
      </form>
    );
  }
}

ReactDOM.render(<NameForm />, document.getElementById("root"));

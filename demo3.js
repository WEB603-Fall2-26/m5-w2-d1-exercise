class NameForm extends React.Component {
  input = React.createRef();

  handleSubmit = (event) => {
    event.preventDefault();
    alert('A name was submitted: ' + this.input.current.value);
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>Name: <input type="text" ref={this.input} /></label>
        <button type="submit">Submit</button>
      </form>
    );
  }
}

ReactDOM.render(<NameForm />, document.getElementById("root"));

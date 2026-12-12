class FileInput extends React.Component {
  fileInput = React.createRef();

  handleSubmit = (event) => {
    event.preventDefault();
    const [file] = this.fileInput.current.files;
    alert(file ? 'Selected file - ' + file.name : 'Choose a file first.');
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>Upload file: <input type="file" ref={this.fileInput} /></label>
        <br />
        <button type="submit">Submit</button>
      </form>
    );
  }
}

ReactDOM.render(<FileInput />, document.getElementById("root"));

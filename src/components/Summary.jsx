function Summary() {
  return (
    <section className="summary">
      <h2>Summary</h2>
      <ul className="summary-list">
        <li className="summary-item">
          <img src="..." alt="" />
          <span className="summary-category">Reaction</span>
          <p className="summary-score">
            <strong>80</strong> / 100
          </p>
        </li>
      </ul>
      <button type="button" className="btn btn-primary">
        Continue
      </button>
    </section>
  );
}

export default Summary;

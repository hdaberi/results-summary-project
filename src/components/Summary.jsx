import reactionIcon from "../assets/images/icon-reaction.svg";
function Summary() {
  return (
    <section className="summary">
      <h2 className="summary-title">Summary</h2>
      <ul className="summary-list">
        <li className="summary-item">
          <div className="summary-item_right">
            <img src={reactionIcon} alt="" />
            <span className="summary-category">Reaction</span>
          </div>
          <p className="summary-score">
            <strong>80</strong> / <span>100</span>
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

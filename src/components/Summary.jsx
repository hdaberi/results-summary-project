import { dataFile } from "../data/data.js";
function Summary() {
  return (
    <section className="summary">
      <h2 className="summary-title">Summary</h2>
      <ul className="summary-list">
        {dataFile.map((item) => {
          return <SummaryItem key={item.id} item={item} />;
        })}
      </ul>
      <button type="button" className="btn btn-primary">
        Continue
      </button>
    </section>
  );
}

export default Summary;

function SummaryItem({ item }) {
  const category = item.category.toLowerCase();
  return (
    <li className={`summary-item summary-item--${category}`}>
      <div className="summary-item_right">
        <img src={item.icon} alt={item.category} />
        <span className="summary-category">{item.category}</span>
      </div>
      <p className="summary-score">
        <strong>{item.score}</strong> / <span>100</span>
      </p>
    </li>
  );
}

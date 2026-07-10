function SummaryPanel({ summary }) {

return (

<section className="summary-panel">

<h2>📝 AI Summary</h2>

<div className="summary-box">

{summary || "Summary will appear here..."}

</div>

<button>

📋 Copy Summary

</button>

</section>

);

}

export default SummaryPanel;
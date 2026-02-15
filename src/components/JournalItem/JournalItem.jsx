import "./JournalItem.css";
function JournalItem({ title, text, formatedDate }) {
  return (
    <>
      <div className="journal-item__header">{title}</div>
      <div className="journal-item__body">
        <div className="journal-item__date">{formatedDate}</div>
        <div className="journal-item__text">{text}</div>
      </div>
    </>
  );
}

export default JournalItem;

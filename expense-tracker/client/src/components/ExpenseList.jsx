const ExpenseList = ({ expenses, onDelete, onEdit }) => (
  <ul className="list-group">
    {expenses.map(exp => (
      <li key={exp._id} className="list-group-item d-flex justify-content-between">
        <div>
          <strong>{exp.title}</strong> - ₹{exp.amount} <br />
          <small>{exp.category}</small>
        </div>
        <div>
          <button className="btn btn-sm btn-warning me-2" onClick={() => onEdit(exp)}>Edit</button>
          <button className="btn btn-sm btn-danger" onClick={() => onDelete(exp._id)}>Delete</button>
        </div>
      </li>
    ))}
  </ul>
);

export default ExpenseList;

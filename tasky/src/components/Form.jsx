import './Form.css';

const AddTaskForm = (props) => {

  return (
    <div>
        <form className="note-form" onSubmit={props.submit}>

        <label>
            What to Note:
            <input type="text" name="title" required onChange={(event) => props.change(event)} />
        </label>
        <br />
        <label>
            Due date:
            <input type="date" name="deadline" required onChange={(event) => props.change(event)} />
        </label>
        <br />
        <label>
            Details:
            <textarea name="description" rows={5} onChange={(event) => props.change(event)} />
        </label>
        <br />
        <label>
            Priority:
            <select name="priority" onChange={(event) => props.change(event)} >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
            </select>
        </label>

        <input type="submit" value="Submit" />
        </form>
    </div>
  )
};

export default AddTaskForm;
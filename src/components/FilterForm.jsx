function FilterForm({ value, onChange }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <label>
        Filter by title:{" "}
        <input type="text" value={value} onChange={(event) => onChange(event.target.value)} />
      </label>
    </form>
  );
}

export default FilterForm;

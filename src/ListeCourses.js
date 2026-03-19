function ListeCourses() {
  const items = ['Pain', 'Lait', 'Œufs', 'Beurre'];
  return (
    <div>
      <h2>Liste de courses</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default ListeCourses;
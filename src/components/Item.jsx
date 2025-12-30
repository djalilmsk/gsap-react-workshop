function Item({ number, title, description }) {
  return (
    <div className="flex gap-6">
      <span className="text-3xl font-bold text-yellow-400">{number}</span>
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-gray-300">
          {description}
        </p>
      </div>
    </div>
  );
}

export default Item;

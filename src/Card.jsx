function Card({ title="loding", buttonText ="Check it out",imageUrl,pairaGraph }) {
  return (
    <div className="p-4 max-w-sm bg-white border border-gray-200 rounded-xl mt-8 shadow overflow-hidden transition-shadow">
      <img
        className="w-full h-48 object-cover"
        src={imageUrl}
        alt="Product"
      />

      <h2 className="text-black text-center text-lg font-semibold mt-3">
        {title}
      </h2>

      <p className="text-black mt-2.5 text-sm text-center">
        {pairaGraph}
      </p>

      <button className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer">
       {buttonText}
      </button>
    </div>
  );
}
export default Card;

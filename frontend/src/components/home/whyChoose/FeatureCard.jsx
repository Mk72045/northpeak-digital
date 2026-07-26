const FeatureCard = ({ number, title, description }) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
        {number}
      </div>

      <h3 className="mb-3 text-xl font-semibold text-slate-900">{title}</h3>

      <p className="leading-7 text-gray-600">{description}</p>
    </div>
  );
};

export default FeatureCard;

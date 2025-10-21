import newsData from "@/data/news.json";

export default function NewsList() {
  return (
    <div className="grid gap-4 mt-6">
      {newsData.data.map((news) => (
        <div key={news.id} className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold text-sky-700">{news.title}</h2>
          <p className="text-gray-600">{news.shortDescription}</p>
        </div>
      ))}
    </div>
  );
}

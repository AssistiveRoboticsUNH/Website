interface NewsItem {
  date: string;
  title: string;
  content: string;
}

const news: NewsItem[] = [
  {
    date: 'May 2026',
    title: 'Three New Papers on Visuomotor Policies Released',
    content: 'We are excited to announce three new papers on trajectory-consistent flow matching, safety in visuomotor policies, and task-agnostic safety monitoring. These papers present significant advances in making learned robot policies more robust and safer for real-world deployment.',
  },
  {
    date: 'April 2026',
    title: 'Lab Website Launch',
    content: 'We launched our new lab website to better showcase our research, team, and publications. This new platform will make it easier for collaborators, students, and the broader research community to learn about our work.',
  },
  {
    date: 'March 2026',
    title: 'UNH Computer Science Open House',
    content: 'Members of our lab participated in the UNH Computer Science Department open house, presenting our robotic systems and discussing career opportunities in robotics research. We thank all the prospective students and families who visited our booth.',
  },
];

export default function News() {
  return (
    <>
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container-xl">
          <h1 className="text-5xl font-bold mb-4">News & Updates</h1>
          <p className="text-xl text-gray-300">Latest news from the CARL Lab</p>
        </div>
      </div>

      <div className="container-xl py-20">
        <div className="max-w-3xl mx-auto space-y-8">
          {news.map((item, index) => (
            <article
              key={index}
              className="border-l-4 border-blue-600 bg-white p-6 rounded-lg hover:shadow-md transition"
            >
              <div className="text-blue-600 text-sm font-medium mb-2">{item.date}</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h2>
              <p className="text-gray-700 leading-relaxed">{item.content}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-lg p-8 max-w-3xl mx-auto text-center">
          <h3 className="font-bold text-lg mb-3">Subscribe for Updates</h3>
          <p className="text-gray-700 mb-4">
            Get news and announcements from our lab by subscribing to our <a href="#" className="text-blue-600 hover:text-blue-800">RSS feed</a> or following our research updates on <a href="#" className="text-blue-600 hover:text-blue-800">arXiv</a>.
          </p>
          <button className="btn-primary">Subscribe to RSS Feed</button>
        </div>
      </div>
    </>
  );
}

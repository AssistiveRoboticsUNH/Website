import Link from 'next/link';

interface ResearchHighlightProps {
  title: string;
  description: string;
  arxiv: string;
  tags: string[];
}

export default function ResearchHighlight({
  title,
  description,
  arxiv,
  tags,
}: ResearchHighlightProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <a
          href={`https://arxiv.org/abs/${arxiv}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
        >
          View on arXiv →
        </a>
      </div>
    </div>
  );
}

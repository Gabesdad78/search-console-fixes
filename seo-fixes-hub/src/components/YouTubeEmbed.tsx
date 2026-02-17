import { YouTubeData } from '@/types';

interface YouTubeEmbedProps {
  youtube: YouTubeData;
}

export default function YouTubeEmbed({ youtube }: YouTubeEmbedProps) {
  if (!youtube?.videoId) return null;

  return (
    <div className="my-8">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        {youtube.title || 'Video Guide'}
      </h3>
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900">
        <iframe
          src={`https://www.youtube.com/embed/${youtube.videoId}`}
          title={youtube.title || 'YouTube video player'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      {youtube.description && (
        <p className="mt-3 text-sm text-gray-600">{youtube.description}</p>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { videos } from '../data/mockData';
import { Play, X } from 'lucide-react';

const Videos = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const getYouTubeEmbedUrl = (youtubeId) => {
    return `https://www.youtube.com/embed/${youtubeId}?autoplay=1`;
  };

  return (
    <section id="videos" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-amber-100 rounded-full mb-6">
            <span className="text-amber-600 text-sm font-semibold">فيديوهات الفندق</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            شاهد جولتنا المرئية
          </h2>
          <p className="text-xl text-gray-600">
            تعرف على الفندق من خلال الفيديوهات الحصرية
          </p>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => video.youtubeId && setSelectedVideo(video)}
              className={`group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                video.youtubeId ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
              }`}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent">
                {/* Play Button */}
                {video.youtubeId ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-amber-500 hover:bg-amber-600 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-all shadow-2xl">
                      <Play className="w-8 h-8 text-white mr-1" fill="white" />
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                      <p className="text-white text-sm font-medium">قريباً</p>
                    </div>
                  </div>
                )}

                {/* Info */}
                <div className="absolute bottom-6 right-6 left-6">
                  <h3 className="text-white font-bold text-xl mb-2">{video.title}</h3>
                  <p className="text-gray-200 text-sm">{video.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note for adding videos */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-amber-50 border border-amber-200 rounded-2xl px-8 py-4">
            <p className="text-amber-900 font-medium">
              💡 لإضافة فيديوهات: ارفع الفيديو على يوتيوب وضع رقم الفيديو في ملف <code className="bg-amber-100 px-2 py-1 rounded">/src/data/mockData.js</code>
            </p>
            <p className="text-amber-700 text-sm mt-2">
              مثال: إذا كان رابط الفيديو <code>https://youtube.com/watch?v=ABC123</code> ضع <code>ABC123</code> في خانة youtubeId
            </p>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-6 left-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <div className="max-w-6xl w-full aspect-video" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={getYouTubeEmbedUrl(selectedVideo.youtubeId)}
              title={selectedVideo.title}
              className="w-full h-full rounded-2xl shadow-2xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default Videos;

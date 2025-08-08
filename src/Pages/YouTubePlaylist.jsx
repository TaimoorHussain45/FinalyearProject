import React from 'react';

const playlists = [
  {
    title: 'Fashion Styling Tips',
    description: 'Learn how to style different outfits for various occasions',
    videos: [
      { title: 'How to Style a Casual Outfit', duration: '8:45', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Professional Look for Work', duration: '12:30', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Evening Wear Styling', duration: '15:20', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' }
    ],
    totalVideos: 15,
    totalDuration: '3h 45m'
  },
  {
    title: 'Shopping Guides',
    description: 'Expert tips on how to shop smart and find the best deals',
    videos: [
      { title: 'Online Shopping Tips', duration: '10:15', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Finding the Right Size', duration: '7:30', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Budget Shopping Strategies', duration: '11:45', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' }
    ],
    totalVideos: 12,
    totalDuration: '2h 30m'
  },
  {
    title: 'Seasonal Fashion Trends',
    description: 'Stay updated with the latest fashion trends for each season',
    videos: [
      { title: 'Spring Fashion 2024', duration: '9:20', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Summer Style Guide', duration: '13:15', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Fall Fashion Essentials', duration: '8:50', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' }
    ],
    totalVideos: 20,
    totalDuration: '4h 15m'
  },
  {
    title: 'Sustainable Fashion',
    description: 'Learn about eco-friendly fashion choices and sustainable shopping',
    videos: [
      { title: 'Eco-Friendly Materials', duration: '14:30', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Sustainable Shopping Habits', duration: '11:20', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { title: 'Upcycling Old Clothes', duration: '16:45', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' }
    ],
    totalVideos: 8,
    totalDuration: '2h 10m'
  }
];

const YouTubePlaylist = () => {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">YouTube Playlists</h1>
          <p className="text-xl text-gray-600">
            Explore our curated video content to enhance your fashion knowledge and shopping experience
          </p>
        </div>

        <div className="grid gap-8">
          {playlists.map((playlist, playlistIndex) => (
            <div key={playlistIndex} className="bg-gray-50 rounded-lg p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">{playlist.title}</h2>
                <p className="text-gray-600 mb-3">{playlist.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <span className="mr-4">{playlist.totalVideos} videos</span>
                  <span>{playlist.totalDuration}</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {playlist.videos.map((video, videoIndex) => (
                  <div key={videoIndex} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="relative">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-32 object-cover"
                      />
                      <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                        {video.title}
                      </h3>
                      <button className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors">
                        Watch Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button className="bg-gray-800 text-white py-3 px-6 rounded-lg hover:bg-gray-900 transition-colors">
                  View All {playlist.totalVideos} Videos
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Subscribe to Our Channel</h3>
          <p className="text-gray-600 mb-6">
            Get notified when we upload new fashion and shopping content
          </p>
          <button className="bg-red-600 text-white py-3 px-8 rounded-lg hover:bg-red-700 transition-colors">
            Subscribe to SHOP.CO
          </button>
        </div>
      </div>
    </div>
  );
};

export default YouTubePlaylist; 
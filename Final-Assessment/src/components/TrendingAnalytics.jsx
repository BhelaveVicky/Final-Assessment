// TrendingAnalytics component - lazy loaded sidebar
function TrendingAnalytics() {
  return (
    <div className="bg-gray-100 rounded-lg p-6">
      <h3 className="text-lg font-bold mb-4">Trending Analytics</h3>
      
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-gray-700">#React</span>
          <span className="text-gray-600">12.5K posts</span>
        </div>
        <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500" style={{ width: '75%' }}></div>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-gray-700">#JavaScript</span>
          <span className="text-gray-600">10.2K posts</span>
        </div>
        <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
          <div className="h-full bg-green-500" style={{ width: '60%' }}></div>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-gray-700">#WebDev</span>
          <span className="text-gray-600">8.7K posts</span>
        </div>
        <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
          <div className="h-full bg-yellow-500" style={{ width: '50%' }}></div>
        </div>
      </div>
      
      <div>
        <div className="flex justify-between mb-1">
          <span className="text-gray-700">#Programming</span>
          <span className="text-gray-600">7.3K posts</span>
        </div>
        <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
          <div className="h-full bg-red-500" style={{ width: '45%' }}></div>
        </div>
      </div>
    </div>
  )
}

export default TrendingAnalytics

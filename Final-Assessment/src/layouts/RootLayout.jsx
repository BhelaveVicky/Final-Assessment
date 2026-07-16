import { Outlet } from 'react-router-dom'

// RootLayout - main layout wrapper for the app
function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </div>
    </div>
  )
}

export default RootLayout

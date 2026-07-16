// Profile component - displays user information
function Profile({ user }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center gap-4">
        {/* User Avatar */}
        <img
          src={user.image}
          alt={`${user.firstName} ${user.lastName}`}
          className="w-16 h-16 rounded-full object-cover"
        />
        
        {/* User Info */}
        <div className="text-left">
          <h2 className="text-xl font-bold text-gray-800">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-500">
            {user.company?.title || 'Developer'} at {user.company?.name || 'Tech Company'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile

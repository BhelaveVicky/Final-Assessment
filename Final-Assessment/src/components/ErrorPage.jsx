// ErrorPage - global error boundary
function ErrorPage() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Oops! Something went wrong
      </h1>
      <p className="text-gray-600">Please try refreshing the page</p>
    </div>
  )
}

export default ErrorPage

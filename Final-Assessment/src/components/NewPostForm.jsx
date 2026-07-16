import { Form } from 'react-router-dom'

// NewPostForm component - uses React Router Form instead of useState
function NewPostForm() {
  return (
    <Form method="post" action="." className="bg-white rounded-lg shadow-md p-6 mb-6">
      <textarea
        name="content"
        placeholder="What's on your mind?"
        className="w-full p-4 border border-gray-300 rounded-lg resize-y min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <button
        type="submit"
        className="mt-3 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        Post
      </button>
    </Form>
  )
}

export default NewPostForm

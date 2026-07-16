import { useEffect, useRef } from 'react'

// ReplyModal component - reusable modal for replies
function ReplyModal({ post, onClose }) {
  const inputRef = useRef(null)

  // Auto-focus input when modal opens
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 w-full max-w-md mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4">Reply to post</h3>
        
        {/* Original post preview */}
        <p className="text-gray-600 mb-4 italic">"{post.body}"</p>
        
        {/* Reply input */}
        <textarea
          ref={inputRef}
          placeholder="Write your reply..."
          className="w-full p-4 border border-gray-300 rounded-lg resize-y min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />
        
        {/* Action buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Reply
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReplyModal

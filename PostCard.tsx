import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Post } from './post';

interface PostCardProps {
  post: Post;
  onDelete: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const navigate = useNavigate();
  
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img 
        src={post.thumbnail} 
        alt={post.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="mb-2">
          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
            {post.category}
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2 line-clamp-2 hover:text-blue-600 cursor-pointer">
          {post.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {post.content.substring(0, 100)}...
        </p>
        <div className="text-sm text-gray-500 mb-4 space-y-1">
          <p className="flex items-center">
            <span className="mr-1">👤</span> {post.author}
          </p>
          <p className="flex items-center">
            <span className="mr-1">Ngày đăng</span> {formatDate(post.date)}
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => navigate(`/posts/${post.id}`)}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Đọc thêm
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            title="Xóa bài viết"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
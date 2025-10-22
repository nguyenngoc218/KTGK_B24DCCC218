import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Post } from './post';

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: string) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ posts, onDelete }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const post = posts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Không tìm thấy bài viết</h2>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
      navigate('/');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <img 
          src={post.thumbnail} 
          alt={post.title}
          className="w-full h-96 object-cover"
        />
        <div className="p-8">
          <div className="mb-4">
            <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded font-medium">
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-4 text-gray-800">{post.title}</h1>
          <div className="flex items-center text-gray-600 mb-6 space-x-4">
            <span className="flex items-center">
              <span className="mr-1">👤</span> {post.author}
            </span>
            <span className="flex items-center">
              <span className="mr-1">Ngày đăng</span> {formatDate(post.date)}
            </span>
          </div>
          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 pt-6 border-t">
            <button
              onClick={() => navigate('/')}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition font-medium"
            >
              ← Quay lại
            </button>
            <button
              onClick={() => navigate(`/posts/edit/${post.id}`)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Chỉnh sửa
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition font-medium"
            >
              Xóa bài viết
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
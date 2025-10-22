import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Post } from './post';
import PostCard from './PostCard';

interface PostListProps {
  posts: Post[];
  onDelete: (id: string) => void; // ham k tra ve gtri nao
}

const PostList: React.FC<PostListProps> = ({ posts, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-gray-800">Danh sách bài viết</h1>
        <p className="text-gray-600 mb-6 text-lg">
          Tổng số bài viết: <span className="font-semibold text-blue-600">{filteredPosts.length}</span>
        </p>
        <div className="flex gap-4 flex-col sm:flex-row">
          <input
            type="text"
            placeholder="Tìm kiếm theo tiêu đề bài viết..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <button
            onClick={() => navigate('/create')}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-semibold whitespace-nowrap"
          >
            Viết bài mới
          </button>
        </div>
      </div>
      
      {filteredPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">Không tìm thấy bài viết nào !</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostList;
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import PostList from './PostList';
import { Post } from './post';
import PostForm from "./PostForm";
import { duLieuDauVao } from './DuLieuDauVao';
import PostDetail from './PostDetail';


const CreatePostPage: React.FC<{ onCreatePost: (post: Omit<Post, 'id' | 'date'>) => void }> = ({ onCreatePost }) => {
  const navigate = useNavigate();

  const handleSubmit = (postData: Omit<Post, 'id' | 'date'>) => {
    onCreatePost(postData);
    alert('Đăng bài thành công!');
    navigate('/');
  };

  return (
    <PostForm 
      onSubmit={handleSubmit}
      onCancel={() => navigate('/')}
    />
  );
};

const EditPostPage: React.FC<{ posts: Post[]; onUpdatePost: (id: string, post: Omit<Post, 'id' | 'date'>) => void }> = ({ posts, onUpdatePost }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const post = posts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Không tìm thấy bài viết</h2>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  const handleSubmit = (postData: Omit<Post, 'id' | 'date'>) => {
    onUpdatePost(post.id, postData);
    alert('Cập nhật thành công!');
    navigate(`/posts/${post.id}`);
  };

  return (
    <PostForm 
      post={post}
      onSubmit={handleSubmit}
      onCancel={() => navigate(`/posts/${post.id}`)}
      isEdit={true}
    />
  );
};

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(duLieuDauVao);

  const handleCreatePost = (postData: Omit<Post, 'id' | 'date'>) => {
    const newPost: Post = {
      ...postData,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setPosts([newPost, ...posts]);
  };

  const handleUpdatePost = (id: string, postData: Omit<Post, 'id' | 'date'>) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, ...postData } : post
    ));
  };

  const handleDeletePost = (id: string) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<PostList posts={posts} onDelete={handleDeletePost} />} />
          <Route path="/create" element={<CreatePostPage onCreatePost={handleCreatePost} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={handleDeletePost} />} />
          <Route path="/posts/edit/:id" element={<EditPostPage posts={posts} onUpdatePost={handleUpdatePost} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
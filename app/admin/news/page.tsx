
'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import Notification from '@/components/Notification';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useNotification } from '@/hooks/useNotification';
import { useSubmitCooldown } from '@/hooks/useSubmitCooldown';

const RichTextEditor = dynamic(() => import('@/components/admin/RichTextEditor'), {
  ssr: false,
  loading: () => <p>Loading editor...</p>,
});

interface NewsCategory {
  id: number;
  name: string;
}

interface Project {
  id: number;
  title: string;
  slug: string;
}

interface News {
  id: number;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  thumbnailUrl: string;
  publishedAt: string | null;
  category: NewsCategory;
  projectId?: number | null;
  project?: Project | null;
  status: 'DRAFT' | 'PUBLISHED';
  viewCount: number;
}

export default function NewsPage() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const [filteredNews, setFilteredNews] = useState<News[]>([]);
  const [categories, setCategories] = useState<NewsCategory[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');
  const [filterCategory, setFilterCategory] = useState<number | ''>('');
  const [bulkAction, setBulkAction] = useState<'activate' | 'deactivate' | 'delete' | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean; id: number | null; message: string }>({ isOpen: false, id: null, message: '' });
  const { notifications, showNotification, removeNotification } = useNotification();
  const { isDisabled, setSubmitting, startCooldown, getButtonText } = useSubmitCooldown(2);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    thumbnailUrl: '',
    publishedAt: new Date().toISOString().split('T')[0],
    categoryId: 0,
    projectId: 0,
    status: 'PUBLISHED' as 'DRAFT' | 'PUBLISHED',
  });

  useEffect(() => {
    fetchNews();
    fetchCategories();
    fetchProjects();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await fetch('/api/news?admin=true');
      const data = await response.json();
      setNewsList(data);
      setFilteredNews(data);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = [...newsList];

    if (searchQuery) {
      result = result.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (n.excerpt && n.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (filterCategory) {
      result = result.filter(n => n.category.id === filterCategory);
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => {
        const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
        const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
        return dateB - dateA;
      });
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => {
        const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
        const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
        return dateA - dateB;
      });
    } else if (sortBy === 'popular') {
      result.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
    }

    setFilteredNews(result);
  }, [newsList, searchQuery, sortBy, filterCategory]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/news-categories');
      const data = await response.json();
      setCategories(data.filter((cat: any) => cat.isActive));
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects?status=PUBLISHED');
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleOpenModal = (news?: News) => {
    if (news) {
      setEditingNews(news);
      setFormData({
        title: news.title || '',
        slug: news.slug || '',
        excerpt: news.excerpt || '',
        content: news.content || '',
        thumbnailUrl: news.thumbnailUrl || '',
        publishedAt: news.publishedAt ? new Date(news.publishedAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        categoryId: news.category?.id || 0,
        projectId: news.projectId || 0,
        status: news.status || 'PUBLISHED',
      });
    } else {
      setEditingNews(null);
      setFormData({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        thumbnailUrl: '',
        publishedAt: new Date().toISOString().split('T')[0],
        categoryId: categories[0]?.id || 0,
        projectId: 0,
        status: 'PUBLISHED',
      });
    }
    setShowModal(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formDataUpload = new FormData();
    formDataUpload.append('file', file);
    formDataUpload.append('type', 'image');

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload,
      });
      const data = await response.json();
      setFormData((prev) => ({ ...prev, thumbnailUrl: data.url }));
    } catch (error) {
      console.error('Upload error:', error);
      showNotification('error', 'Lỗi tải ảnh lên');
    } finally {
      setUploading(false);
    }
  };

  // Parse Google Drive link to direct link
  const parseGoogleDriveLink = (url: string): string => {
    if (!url) return url;
    
    // Match: https://drive.google.com/file/d/FILE_ID/view
    const match = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/uc?export=view&id=${match[1]}`;
    }
    
    return url;
  };

  const handleThumbnailUrlChange = (url: string) => {
    const parsedUrl = parseGoogleDriveLink(url);
    setFormData({ ...formData, thumbnailUrl: parsedUrl });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.title.trim()) {
      showNotification('error', 'Vui lòng nhập tiêu đề');
      return;
    }
    if (!formData.slug.trim()) {
      showNotification('error', 'Vui lòng nhập slug');
      return;
    }
    if (!formData.content.trim()) {
      showNotification('error', 'Vui lòng nhập nội dung');
      return;
    }
    if (!formData.thumbnailUrl.trim()) {
      showNotification('error', 'Vui lòng nhập URL ảnh hoặc tải ảnh lên');
      return;
    }

    setSubmitting(true);
    try {
      const url = editingNews ? `/api/news/${editingNews.id}` : '/api/news';
      const method = editingNews ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchNews();
        showNotification('success', 'Lưu tin tức thành công!');
        startCooldown();
        setShowModal(false);
        setEditingNews(null);
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi lưu dữ liệu');
      }
    } catch (error) {
      console.error('Error saving news:', error);
      showNotification('error', 'Lỗi lưu dữ liệu');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    setConfirmDialog({ isOpen: true, id, message: 'Bạn có chắc muốn xóa bài viết này?' });
  };

  const confirmDelete = async () => {
    const id = confirmDialog.id;
    setConfirmDialog({ isOpen: false, id: null, message: '' });
    if (!id) return;

    try {
      const response = await fetch(`/api/news/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchNews();
        showNotification('success', 'Xóa tin tức thành công!');
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi xóa dữ liệu');
      }
    } catch (error) {
      console.error('Error deleting news:', error);
      showNotification('error', 'Lỗi xóa dữ liệu');
    }
  };

  const toggleSelection = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((selectedId) => selectedId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredNews.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredNews.map((n) => n.id));
    }
  };

  const handleBulkAction = async (action: 'activate' | 'deactivate' | 'delete') => {
    if (selectedIds.length === 0) return;

    const confirmMessages = {
      activate: `Bạn có chắc muốn hiển thị ${selectedIds.length} bài viết đã chọn?`,
      deactivate: `Bạn có chắc muốn ẩn ${selectedIds.length} bài viết đã chọn?`,
      delete: `Bạn có chắc muốn xóa ${selectedIds.length} bài viết đã chọn? Hành động này không thể hoàn tác!`,
    };

    setBulkAction(action);
    setConfirmDialog({
      isOpen: true,
      id: null,
      message: confirmMessages[action]
    });
  };

  const executeBulkAction = async (action: 'activate' | 'deactivate' | 'delete') => {
    try {
      if (action === 'delete') {
        await Promise.all(
          selectedIds.map((id) =>
            fetch(`/api/news/${id}`, { method: 'DELETE' })
          )
        );
        showNotification('success', `Đã xóa ${selectedIds.length} bài viết thành công!`);
      } else {
        const status = action === 'activate' ? 'PUBLISHED' : 'DRAFT';
        await Promise.all(
          selectedIds.map((id) =>
            fetch(`/api/news/${id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ status }),
            })
          )
        );
        showNotification('success', action === 'activate' ? 'Hiển thị thành công!' : 'Ẩn thành công!');
      }
      await fetchNews();
      setSelectedIds([]);
    } catch (error) {
      console.error('Error performing bulk action:', error);
      showNotification('error', 'Lỗi thực hiện thao tác');
    }
  };

  const confirmBulkAction = async () => {
    setConfirmDialog({ isOpen: false, id: null, message: '' });
    if (bulkAction) {
      await executeBulkAction(bulkAction);
      setBulkAction(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
      </div>
    );
  }

  return (
    <>
      {notifications.map((notification) => (
        <Notification
          key={notification.id}
          type={notification.type}
          message={notification.message}
          onClose={() => removeNotification(notification.id)}
        />
      ))}

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        message={confirmDialog.message}
        onConfirm={confirmDialog.id ? confirmDelete : confirmBulkAction}
        onCancel={() => {
          setConfirmDialog({ isOpen: false, id: null, message: '' });
          setBulkAction(null);
        }}
        type="danger"
      />
      
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tin tức</h1>
          <p className="text-gray-600 mt-1">Quản lý bài viết tin tức <a href="https://www.canva.com/design/DAG9Wt3oMF8/4soO0WByz2gqZiHOfjoCZA/edit?utm_content=DAG9Wt3oMF8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" className='text-blue underline ml-1'>Chỉnh sửa ảnh tại đây</a></p>
        </div>
        <button onClick={() => handleOpenModal()} className="flex items-center space-x-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg transition-colors"><Plus className="w-5 h-5" /><span>Thêm Bài viết</span></button>
      </div>

      {selectedIds.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
          <span className="text-green-800 font-medium">Đã chọn {selectedIds.length} bài viết</span>
          <div className="flex items-center space-x-2">
            <button onClick={() => handleBulkAction('activate')} className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"><Eye className="w-4 h-4" /><span>Hiển thị</span></button>
            <button onClick={() => handleBulkAction('deactivate')} className="flex items-center space-x-1 px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors"><EyeOff className="w-4 h-4" /><span>Ẩn</span></button>
            <button onClick={() => handleBulkAction('delete')} className="flex items-center space-x-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"><Trash2 className="w-4 h-4" /><span>Xóa</span></button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <input type="text" placeholder="Tìm kiếm theo tiêu đề hoặc nội dung..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
          </div>
          <div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'popular')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
              <option value="newest">Mới nhất</option>
              <option value="oldest">Cũ nhất</option>
              <option value="popular">Phổ biến nhất</option>
            </select>
          </div>
          <div>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value ? parseInt(e.target.value) : '')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
              <option value="">Tất cả danh mục</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="text-gray-600 text-sm mt-3">
          Hiển thị {filteredNews.length} / {newsList.length} bài viết
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-sm font-semibold text-gray-700 w-12">
                <input type="checkbox" checked={selectedIds.length === newsList.length && newsList.length > 0} onChange={toggleSelectAll} className="w-4 h-4 text-green-600 rounded focus:ring-green-500" />
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Ảnh</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tiêu đề</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Danh mục</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Ngày đăng</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Lượt xem</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {newsList.map((news) => (
              <tr key={news.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4">
                  <input type="checkbox" checked={selectedIds.includes(news.id)} onChange={() => toggleSelection(news.id)} className="w-4 h-4 text-green-600 rounded focus:ring-green-500" />
                </td>
                <td className="py-3 px-4">
                  <div className="relative w-20 h-14 rounded overflow-hidden">
                    <Image src={news.thumbnailUrl || '/images/page/section-7-tintuc-1.jpg'} alt={news.title} fill className="object-cover" />
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="font-medium text-gray-900">{news.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{news.publishedAt ? formatDate(news.publishedAt) : 'Chưa xuất bản'}</div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                    {news.category.name}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 text-sm">
                  {news.publishedAt ? formatDate(news.publishedAt) : 'Chưa xuất bản'}
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Eye className="w-4 h-4" />
                    <span>{news.viewCount}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${news.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {news.status === 'PUBLISHED' ? 'Hiển thị' : 'Ẩn'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <button onClick={() => handleOpenModal(news)} className="p-2 text-green-700 hover:bg-green-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(news.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredNews.length === 0 && newsList.length > 0 && (
          <div className="py-12 text-center text-gray-500">
            Không tìm thấy kết quả phù hợp
          </div>
        )}

        {newsList.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            Chưa có bài viết nào. Nhấn "Thêm Bài viết" để tạo mới.
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">
                {editingNews ? 'Chỉnh sửa Bài viết' : 'Thêm Bài viết mới'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề *</label>
                    <input type="text" value={formData.title || ''} onChange={(e) => { const title = e.target.value; setFormData({ ...formData, title, slug: generateSlug(title) }); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                    <input type="text" value={formData.slug || ''} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả ngắn</label>
                  <textarea value={formData.excerpt || ''} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="Mô tả ngắn hiển thị trong danh sách bài viết..." />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nội dung *</label>
                  <RichTextEditor value={formData.content} onChange={(value) => setFormData({ ...formData, content: value })} height={400} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ảnh đại diện *</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required={!formData.thumbnailUrl} disabled={uploading} />
                  {formData.thumbnailUrl && (
                    <div className="mt-2 relative w-full h-48 rounded-lg overflow-hidden group">
                      <Image src={formData.thumbnailUrl} alt="Preview" fill className="object-cover" />
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, thumbnailUrl: '' })}
                        className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Danh mục *</label>
                    <select value={formData.categoryId} onChange={(e) => setFormData({ ...formData, categoryId: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required>
                      <option value="">Chọn danh mục</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ngày đăng *</label>
                    <input type="date" value={formData.publishedAt || ''} onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Liên kết dự án</label>
                  <select value={formData.projectId} onChange={(e) => setFormData({ ...formData, projectId: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
                    <option value="0">-- Không liên kết --</option>
                    {projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.title}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Chọn dự án liên quan để hiển thị link trong chi tiết tin tức</p>
                </div>

                <div className="flex items-center">
                  <input type="checkbox" id="status" checked={formData.status === 'PUBLISHED'} onChange={(e) => setFormData({ ...formData, status: e.target.checked ? 'PUBLISHED' : 'DRAFT' })} className="w-4 h-4 text-green-700 rounded focus:ring-green-700" />
                  <label htmlFor="status" className="ml-2 text-sm text-gray-700">Hiển thị trên website</label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50" disabled={uploading}>Hủy</button>
                  <button type="submit" className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg disabled:opacity-50" disabled={uploading}>{uploading ? 'Đang tải...' : 'Lưu'}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

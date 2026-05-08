
'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Image as ImageIcon, Video, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Notification from '@/components/Notification';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useNotification } from '@/hooks/useNotification';
import { useSubmitCooldown } from '@/hooks/useSubmitCooldown';

interface HeroSlide {
  id: number;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  imageUrl: string;
  videoUrl?: string | null;
  page: string;
  order: number;
  isActive: boolean;
}

const PAGE_OPTIONS = [
  { value: 'home', label: 'Trang chủ' },
  { value: 'introduction', label: 'Giới thiệu' },
  { value: 'projects', label: 'Dự án' },
  { value: 'furniture', label: 'Nội thất' },
  { value: 'construction', label: 'Kiến trúc' },
  { value: 'news', label: 'Tin tức' },
  { value: 'contact', label: 'Liên hệ' },
];

export default function HeroSlidesPage() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [filterPage, setFilterPage] = useState<string>('home');
  const [bulkAction, setBulkAction] = useState<'activate' | 'deactivate' | 'delete' | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean; id: number | null; message: string }>({ isOpen: false, id: null, message: '' });
  const { notifications, showNotification, removeNotification } = useNotification();
  const { isDisabled, setSubmitting, startCooldown, getButtonText } = useSubmitCooldown(2);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    imageUrl: '',
    videoUrl: '',
    page: 'home',
    order: 0,
    isActive: true,
  });

  useEffect(() => {
    fetchSlides();
  }, []);

  const fetchSlides = async () => {
    try {
      const response = await fetch('/api/hero-slides?admin=true');
      const data = await response.json();
      setSlides(data);
    } catch (error) {
      console.error('Error fetching slides:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (slide?: HeroSlide) => {
    if (slide) {
      setEditingSlide(slide);
      setFormData({
        title: slide.title,
        subtitle: slide.subtitle || '',
        description: slide.description || '',
        imageUrl: slide.imageUrl,
        videoUrl: slide.videoUrl || '',
        page: slide.page,
        order: slide.order,
        isActive: slide.isActive,
      });
    } else {
      const defaultPage = filterPage;
      setEditingSlide(null);
      setFormData({
        title: '',
        subtitle: '',
        description: '',
        imageUrl: '',
        videoUrl: '',
        page: defaultPage,
        // Only set order for home page
        order: defaultPage === 'home' ? slides.filter(s => s.page === 'home').length : 0,
        isActive: true,
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingSlide(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'image');

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setFormData((prev) => ({ ...prev, imageUrl: data.url }));
    } catch (error) {
      console.error('Upload error:', error);
      showNotification('error', 'Lỗi tải ảnh lên');
    } finally {
      setUploading(false);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'video');

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setFormData((prev) => ({ ...prev, videoUrl: data.url }));
    } catch (error) {
      console.error('Upload error:', error);
      showNotification('error', 'Lỗi tải video lên');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields - only image or video is required
    if (!formData.imageUrl.trim() && !formData.videoUrl.trim()) {
      showNotification('error', 'Vui lòng tải ảnh hoặc video lên');
      return;
    }

    setSubmitting(true);
    try {
      const url = editingSlide
        ? `/api/hero-slides/${editingSlide.id}`
        : '/api/hero-slides';
      const method = editingSlide ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchSlides();
        showNotification('success', 'Lưu slide thành công!');
        startCooldown();
        handleCloseModal();
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi lưu dữ liệu');
      }
    } catch (error) {
      console.error('Error saving slide:', error);
      showNotification('error', 'Lỗi lưu dữ liệu');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    setConfirmDialog({ isOpen: true, id, message: 'Bạn có chắc muốn xóa slide này?' });
  };

  const confirmDelete = async () => {
    const id = confirmDialog.id;
    setConfirmDialog({ isOpen: false, id: null, message: '' });
    if (!id) return;

    try {
      const response = await fetch(`/api/hero-slides/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchSlides();
        showNotification('success', 'Xóa slide thành công!');
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi xóa dữ liệu');
      }
    } catch (error) {
      console.error('Error deleting slide:', error);
      showNotification('error', 'Lỗi xóa dữ liệu');
    }
  };

  const toggleSelection = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((selectedId) => selectedId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    const filteredSlides = slides.filter(slide => filterPage === 'all' || slide.page === filterPage);
    const filteredIds = filteredSlides.map(s => s.id);
    
    if (selectedIds.length === filteredIds.length && filteredIds.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredIds);
    }
  };

  const handleBulkAction = async (action: 'activate' | 'deactivate' | 'delete') => {
    if (selectedIds.length === 0) return;

    const confirmMessages = {
      activate: `Bạn có chắc muốn hiển thị ${selectedIds.length} slide đã chọn?`,
      deactivate: `Bạn có chắc muốn ẩn ${selectedIds.length} slide đã chọn?`,
      delete: `Bạn có chắc muốn xóa ${selectedIds.length} slide đã chọn? Hành động này không thể hoàn tác!`,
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
            fetch(`/api/hero-slides/${id}`, { method: 'DELETE' })
          )
        );
        showNotification('success', `Đã xóa ${selectedIds.length} slide thành công!`);
      } else {
        const isActive = action === 'activate';
        await Promise.all(
          selectedIds.map((id) =>
            fetch(`/api/hero-slides/${id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ isActive }),
            })
          )
        );
        showNotification('success', action === 'activate' ? 'Hiển thị thành công!' : 'Ẩn thành công!');
      }
      await fetchSlides();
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
            <h1 className="text-3xl font-bold text-gray-900">Hero Slides</h1>
            <p className="text-gray-600 mt-1 ">Quản lý banner cho các trang <a href="https://www.canva.com/design/DAG9Ws5Kfl0/g3v_qzgy3D8NWVM0kfW4-g/edit?utm_content=DAG9Ws5Kfl0&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" className='text-blue underline ml-1'>Chỉnh sửa ảnh tại đây</a></p>
          </div>
          <button onClick={() => handleOpenModal()} className="flex items-center space-x-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg transition-colors"><Plus className="w-5 h-5" /><span>Thêm Slide</span></button>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 flex gap-4 items-center">
          <label className="block text-base font-medium text-gray-700">Lọc theo trang:</label>
          <select value={filterPage} onChange={(e) => setFilterPage(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
            {PAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
            <span className="text-green-800 font-medium">
              Đã chọn {selectedIds.length} slide
            </span>
            <div className="flex items-center space-x-2">
              <button onClick={() => handleBulkAction('activate')} className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"><Eye className="w-4 h-4" /><span>Hiển thị</span></button>
              <button onClick={() => handleBulkAction('deactivate')} className="flex items-center space-x-1 px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors"><EyeOff className="w-4 h-4" /><span>Ẩn</span></button>
              <button onClick={() => handleBulkAction('delete')} className="flex items-center space-x-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"><Trash2 className="w-4 h-4" /><span>Xóa</span></button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-sm font-semibold text-gray-700 w-12">
                  <input type="checkbox" checked={selectedIds.length === slides.filter(slide => filterPage === 'all' || slide.page === filterPage).length && selectedIds.length > 0} onChange={toggleSelectAll} className="w-4 h-4 text-green-600 rounded focus:ring-green-500" />
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Preview</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tiêu đề</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trang</th>
                {(filterPage === 'all' || filterPage === 'home') && (
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thứ tự</th>
                )}
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Media</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {slides.filter(slide => filterPage === 'all' || slide.page === filterPage).map((slide) => (
                <tr key={slide.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <input type="checkbox" checked={selectedIds.includes(slide.id)} onChange={() => toggleSelection(slide.id)} className="w-4 h-4 text-green-600 rounded focus:ring-green-500" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="relative w-20 h-12 rounded overflow-hidden">
                      {slide.videoUrl ? (
                        <video
                          src={slide.videoUrl}
                          className="w-full h-full object-cover"
                          muted
                        />
                      ) : (
                        <Image src={slide.imageUrl} alt={slide.title || 'Hero slide image'} fill className="object-cover" />
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{slide.title || <span className="text-gray-400 italic">Không có tiêu đề</span>}</p>
                      {slide.subtitle && (
                        <p className="text-sm text-gray-500">{slide.subtitle}</p>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {PAGE_OPTIONS.find(p => p.value === slide.page)?.label || slide.page}
                    </span>
                  </td>
                  {(filterPage === 'all' || filterPage === 'home') && (
                    <td className="py-3 px-4 text-gray-600">{slide.order}</td>
                  )}
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${slide.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                        }`}
                    >
                      {slide.isActive ? 'Hiển thị' : 'Ẩn'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <ImageIcon className="w-4 h-4 text-green-700" />
                      {slide.videoUrl && <Video className="w-4 h-4 text-green-700" />}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button onClick={() => handleOpenModal(slide)} className="p-2 text-green-700 hover:bg-green-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(slide.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {slides.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              Chưa có slide nào. Nhấn "Thêm Slide" để tạo mới.
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-4">
                  {editingSlide ? 'Chỉnh sửa Slide' : 'Thêm Slide mới'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tiêu đề
                    </label>
                    <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Trang hiển thị *
                    </label>
                    <select value={formData.page} onChange={(e) => setFormData({ ...formData, page: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required>
                      {PAGE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {formData.page !== 'home' && (
                      <p className="mt-1 text-xs text-amber-600">
                        ⚠️ Các trang khác ngoài Trang chủ chỉ được phép có 1 ảnh/video duy nhất
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phụ đề
                    </label>
                    <input type="text" value={formData.subtitle} onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Mô tả
                    </label>
                    <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ảnh nền (ảnh hoặc video là bắt buộc) *
                    </label>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full px-3 py-2 border border-gray-300 rounded-lg" disabled={uploading} />
                    {formData.imageUrl && (
                      <div className="mt-2 relative w-full h-40 rounded-lg overflow-hidden group">
                        <Image src={formData.imageUrl} alt="Preview" fill className="object-cover" />
                        <button type="button" onClick={() => setFormData({ ...formData, imageUrl: '' })} className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Video (tùy chọn - nếu có video sẽ ưu tiên hiển thị thay ảnh)
                    </label>
                    <input type="file" accept="video/*" onChange={handleVideoUpload} className="w-full px-3 py-2 border border-gray-300 rounded-lg" disabled={uploading} />
                    {formData.videoUrl && (
                      <div className="mt-2 relative group">
                        <video
                          src={formData.videoUrl}
                          className="w-full h-40 rounded-lg object-cover"
                          controls
                        />
                        <button type="button" onClick={() => setFormData({ ...formData, videoUrl: '' })} className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    )}
                  </div>

                  {formData.page === 'home' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Thứ tự hiển thị
                      </label>
                      <input type="number" value={formData.order} onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
                      <p className="mt-1 text-xs text-gray-500">
                        Trang chủ có thể có tối đa 5 slides
                      </p>
                    </div>
                  )}

                  <div className="flex items-center">
                    <input type="checkbox" id="isActive" checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} className="w-4 h-4 text-green-700 rounded focus:ring-green-700" />
                    <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">
                      Hiển thị trên website
                    </label>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button type="button" onClick={handleCloseModal} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50" disabled={uploading}>Hủy</button>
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

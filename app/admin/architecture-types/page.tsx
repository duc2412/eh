
'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Notification from '@/components/Notification';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useNotification } from '@/hooks/useNotification';
import { useSubmitCooldown } from '@/hooks/useSubmitCooldown';

interface ArchitectureType {
  id: number;
  name: string;
  slug: string;
  imageUrl: string;
  order: number;
  isActive: boolean;
}

export default function ArchitectureTypesPage() {
  const [types, setTypes] = useState<ArchitectureType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingType, setEditingType] = useState<ArchitectureType | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkAction, setBulkAction] = useState<'show' | 'hide' | 'delete' | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean; id: number | null; message: string }>({ isOpen: false, id: null, message: '' });
  const { notifications, showNotification, removeNotification } = useNotification();
  const { isDisabled, setSubmitting, startCooldown, getButtonText } = useSubmitCooldown(2);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    imageUrl: '',
    order: 0,
    isActive: true,
  });

  useEffect(() => {
    fetchTypes();
  }, []);

  const fetchTypes = async () => {
    try {
      const response = await fetch('/api/architecture-types?admin=true', { cache: 'no-store' });
      const data = await response.json();
      setTypes(data);
    } catch (error) {
      console.error('Error fetching types:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleOpenModal = (type?: ArchitectureType) => {
    if (type) {
      setEditingType(type);
      setFormData({
        name: type.name,
        slug: type.slug,
        imageUrl: type.imageUrl,
        order: type.order,
        isActive: type.isActive,
      });
    } else {
      setEditingType(null);
      setFormData({
        name: '',
        slug: '',
        imageUrl: '',
        order: types.length,
        isActive: true,
      });
    }
    setShowModal(true);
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

  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, imageUrl: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name.trim()) {
      showNotification('error', 'Vui lòng nhập tên kiểu kiến trúc');
      return;
    }
    if (!formData.slug.trim()) {
      showNotification('error', 'Vui lòng nhập slug');
      return;
    }
    if (!formData.imageUrl.trim()) {
      showNotification('error', 'Vui lòng nhập URL ảnh hoặc tải ảnh lên');
      return;
    }

    setSubmitting(true);
    try {
      const url = editingType
        ? `/api/architecture-types/${editingType.id}`
        : '/api/architecture-types';
      const method = editingType ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchTypes();
        showNotification('success', 'Lưu kiểu kiến trúc thành công!');
        startCooldown();
        setShowModal(false);
        setEditingType(null);
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi lưu dữ liệu');
      }
    } catch (error) {
      console.error('Error saving type:', error);
      showNotification('error', 'Lỗi lưu dữ liệu');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    setConfirmDialog({ isOpen: true, id, message: 'Bạn có chắc muốn xóa kiểu kiến trúc này?' });
  };

  const confirmDelete = async () => {
    const id = confirmDialog.id;
    setConfirmDialog({ isOpen: false, id: null, message: '' });
    if (!id) return;

    try {
      const response = await fetch(`/api/architecture-types/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchTypes();
        showNotification('success', 'Xóa kiểu kiến trúc thành công!');
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi xóa dữ liệu');
      }
    } catch (error) {
      console.error('Error deleting type:', error);
      showNotification('error', 'Lỗi xóa dữ liệu');
    }
  };

  const toggleSelection = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    setSelectedIds(selectedIds.length === types.length ? [] : types.map(c => c.id));
  };

  const handleBulkAction = async (action: 'show' | 'hide' | 'delete') => {
    if (selectedIds.length === 0) {
      showNotification('error', 'Vui lòng chọn ít nhất một mục');
      return;
    }

    if (action === 'delete') {
      setBulkAction(action);
      setConfirmDialog({
        isOpen: true,
        id: null,
        message: `Bạn có chắc muốn xóa ${selectedIds.length} mục đã chọn?`
      });
      return;
    }

    await executeBulkAction(action);
  };

  const executeBulkAction = async (action: 'show' | 'hide' | 'delete') => {
    try {
      if (action === 'delete') {
        await Promise.all(
          selectedIds.map(id =>
            fetch(`/api/architecture-types/${id}`, { method: 'DELETE' })
          )
        );
        showNotification('success', `Đã xóa ${selectedIds.length} mục thành công!`);
      } else {
        await Promise.all(
          selectedIds.map(id =>
            fetch(`/api/architecture-types/${id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...types.find(c => c.id === id),
                isActive: action === 'show',
              }),
            })
          )
        );
        showNotification('success', action === 'show' ? 'Hiển thị thành công!' : 'Ẩn thành công!');
      }

      await fetchTypes();
      setSelectedIds([]);
    } catch (error) {
      console.error('Error performing bulk action:', error);
      showNotification('error', 'Lỗi thực hiện hành động');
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
            <h1 className="text-3xl font-bold text-gray-900">Kiểu Kiến trúc</h1>
            <p className="text-gray-600 mt-1">Quản lý các kiểu kiến trúc <a href="https://www.canva.com/design/DAG9Wt3oMF8/4soO0WByz2gqZiHOfjoCZA/edit?utm_content=DAG9Wt3oMF8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" className='text-blue underline ml-1'>Chỉnh sửa ảnh tại đây</a></p>
          </div>
          <button onClick={() => handleOpenModal()} className="flex items-center space-x-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg transition-colors"><Plus className="w-5 h-5" /><span>Thêm Kiểu</span></button>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
            <span className="text-green-800 font-medium">
              Đã chọn {selectedIds.length} mục
            </span>
            <div className="flex items-center space-x-2">
              <button onClick={() => handleBulkAction('show')} className="flex items-center space-x-1 bg-white hover:bg-green-50 text-green-700 px-3 py-1.5 rounded border border-green-200 transition-colors"><Eye className="w-4 h-4" /><span>Hiển thị</span></button>
              <button onClick={() => handleBulkAction('hide')} className="flex items-center space-x-1 bg-white hover:bg-gray-50 text-gray-700 px-3 py-1.5 rounded border border-gray-200 transition-colors"><EyeOff className="w-4 h-4" /><span>Ẩn</span></button>
              <button onClick={() => handleBulkAction('delete')} className="flex items-center space-x-1 bg-white hover:bg-red-50 text-red-600 px-3 py-1.5 rounded border border-red-200 transition-colors"><Trash2 className="w-4 h-4" /><span>Xóa</span></button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 w-12">
                  <input type="checkbox" checked={selectedIds.length === types.length && types.length > 0} onChange={toggleSelectAll} className="w-4 h-4 text-green-700 rounded focus:ring-green-600" />
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Hình ảnh</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tên</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Slug</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thứ tự</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {types.map((type) => (
                <tr key={type.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <input type="checkbox" checked={selectedIds.includes(type.id)} onChange={() => toggleSelection(type.id)} className="w-4 h-4 text-green-700 rounded focus:ring-green-600" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="relative w-16 h-16 rounded overflow-hidden">
                      <Image src={type.imageUrl} alt={type.name} fill className="object-cover" />
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">{type.name}</td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{type.slug}</td>
                  <td className="py-3 px-4 text-gray-600">{type.order}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${type.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {type.isActive ? 'Hiển thị' : 'Ẩn'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button onClick={() => handleOpenModal(type)} className="p-2 text-green-700 hover:bg-green-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(type.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {types.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              Chưa có kiểu kiến trúc nào. Nhấn "Thêm Kiểu" để tạo mới.
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-4">
                  {editingType ? 'Chỉnh sửa Kiểu' : 'Thêm Kiểu mới'}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tên *</label>
                    <input type="text" value={formData.name} onChange={(e) => { const name = e.target.value; setFormData({ ...formData, name, slug: generateSlug(name) }); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                    <input type="text" value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hình ảnh *</label>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required={!formData.imageUrl} disabled={uploading} />
                    {formData.imageUrl && (
                      <div className="mt-2 relative w-full h-40 rounded-lg overflow-hidden group">
                        <Image src={formData.imageUrl} alt="Preview" fill className="object-cover" />
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Thứ tự</label>
                    <input type="number" value={formData.order} onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
                  </div>

                  <div className="flex items-center">
                    <input type="checkbox" id="isActive" checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} className="w-4 h-4 text-green-700 rounded focus:ring-green-700" />
                    <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">Hiển thị trên website</label>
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

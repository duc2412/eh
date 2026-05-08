
'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import Notification from '@/components/Notification';
import ConfirmDialog from '@/components/ConfirmDialog';
import { useNotification } from '@/hooks/useNotification';
import { useSubmitCooldown } from '@/hooks/useSubmitCooldown';

interface ProjectCategory {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  order: number;
  isActive: boolean;
}

export default function ProjectCategoriesPage() {
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ProjectCategory | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkAction, setBulkAction] = useState<'show' | 'hide' | 'delete' | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean; id: number | null; message: string }>({ isOpen: false, id: null, message: '' });
  const { notifications, showNotification, removeNotification } = useNotification();
  const { isDisabled, setSubmitting, startCooldown, getButtonText } = useSubmitCooldown(2);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    order: 0,
    isActive: true,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/project-categories?admin=true');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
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

  const handleOpenModal = (category?: ProjectCategory) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        slug: category.slug,
        description: category.description || '',
        order: category.order,
        isActive: category.isActive,
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        slug: '',
        description: '',
        order: categories.length,
        isActive: true,
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name.trim()) {
      showNotification('error', 'Vui lòng nhập tên danh mục');
      return;
    }
    if (!formData.slug.trim()) {
      showNotification('error', 'Vui lòng nhập slug');
      return;
    }

    setSubmitting(true);
    try {
      const url = editingCategory
        ? `/api/project-categories/${editingCategory.id}`
        : '/api/project-categories';
      const method = editingCategory ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchCategories();
        showNotification('success', 'Lưu danh mục dự án thành công!');
        startCooldown();
        setShowModal(false);
        setEditingCategory(null);
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi lưu dữ liệu');
      }
    } catch (error) {
      console.error('Error saving category:', error);
      showNotification('error', 'Lỗi lưu dữ liệu');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    setConfirmDialog({ isOpen: true, id, message: 'Bạn có chắc muốn xóa danh mục này?' });
  };

  const confirmDelete = async () => {
    const id = confirmDialog.id;
    setConfirmDialog({ isOpen: false, id: null, message: '' });
    if (!id) return;

    try {
      const response = await fetch(`/api/project-categories/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchCategories();
        showNotification('success', 'Xóa danh mục dự án thành công!');
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi xóa dữ liệu');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      showNotification('error', 'Lỗi xóa dữ liệu');
    }
  };

  const toggleSelection = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    setSelectedIds(selectedIds.length === categories.length ? [] : categories.map(c => c.id));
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
            fetch(`/api/project-categories/${id}`, { method: 'DELETE' })
          )
        );
        showNotification('success', `Đã xóa ${selectedIds.length} mục thành công!`);
      } else {
        await Promise.all(
          selectedIds.map(id =>
            fetch(`/api/project-categories/${id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...categories.find(c => c.id === id),
                isActive: action === 'show',
              }),
            })
          )
        );
        showNotification('success', action === 'show' ? 'Hiển thị thành công!' : 'Ẩn thành công!');
      }

      await fetchCategories();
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
          <h1 className="text-3xl font-bold text-gray-900">Danh mục Dự án</h1>
          <p className="text-gray-600 mt-1">Quản lý danh mục dự án</p>
        </div>
        <button onClick={() => handleOpenModal()} className="flex items-center space-x-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg transition-colors"><Plus className="w-5 h-5" /><span>Thêm Danh mục</span></button>
      </div>

      {selectedIds.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
          <span className="text-green-800 font-medium">Đã chọn {selectedIds.length} mục</span>
          <div className="flex items-center space-x-2">
            <button onClick={() => handleBulkAction('show')} className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"><Eye className="w-4 h-4" /><span>Hiển thị</span></button>
            <button onClick={() => handleBulkAction('hide')} className="flex items-center space-x-1 px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors"><EyeOff className="w-4 h-4" /><span>Ẩn</span></button>
            <button onClick={() => handleBulkAction('delete')} className="flex items-center space-x-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"><Trash2 className="w-4 h-4" /><span>Xóa</span></button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 w-12">
                <input type="checkbox" checked={selectedIds.length === categories.length && categories.length > 0} onChange={toggleSelectAll} className="w-4 h-4 text-green-700 rounded focus:ring-green-700" />
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tên</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Slug</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Mô tả</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thứ tự</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4">
                  <input type="checkbox" checked={selectedIds.includes(category.id)} onChange={() => toggleSelection(category.id)} className="w-4 h-4 text-green-700 rounded focus:ring-green-700" />
                </td>
                <td className="py-3 px-4 font-medium text-gray-900">{category.name}</td>
                <td className="py-3 px-4 text-gray-600 text-sm">{category.slug}</td>
                <td className="py-3 px-4 text-gray-600 text-sm max-w-xs truncate">{category.description || '-'}</td>
                <td className="py-3 px-4 text-gray-600">{category.order}</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${category.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {category.isActive ? 'Hiển thị' : 'Ẩn'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <button onClick={() => handleOpenModal(category)} className="p-2 text-green-700 hover:bg-green-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(category.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {categories.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            Chưa có danh mục nào. Nhấn "Thêm Danh mục" để tạo mới.
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">
                {editingCategory ? 'Chỉnh sửa Danh mục' : 'Thêm Danh mục mới'}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                  <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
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
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Hủy</button>
                  <button type="submit" className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg">Lưu</button>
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

'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Calendar, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import { useSubmitCooldown } from '@/hooks/useSubmitCooldown';
import { useNotification } from '@/hooks/useNotification';
import Notification from '@/components/Notification';
import ConfirmDialog from '@/components/ConfirmDialog';

interface Project {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  location?: string | null;
  area?: string | null;
  budget?: string | null;
  completedDate?: Date | null;
  thumbnailUrl: string;
  imageUrls: string[];
  videoUrl?: string | null;
  categoryId?: number | null;
  category?: { id: number; name: string } | null;
  architectureTypeId?: number | null;
  interiorStyleId?: number | null;
  viewCount: number;
  status: 'DRAFT' | 'PUBLISHED' | 'FEATURED';
}

interface ProjectCategory {
  id: number;
  name: string;
}

interface ArchitectureType {
  id: number;
  name: string;
}

interface InteriorStyle {
  id: number;
  name: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [architectureTypes, setArchitectureTypes] = useState<ArchitectureType[]>([]);
  const [interiorStyles, setInteriorStyles] = useState<InteriorStyle[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');
  const [filterCategory, setFilterCategory] = useState<number | ''>('');
  const [bulkAction, setBulkAction] = useState<'activate' | 'deactivate' | 'delete' | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ isOpen: boolean; id: number | null; message: string }>({ isOpen: false, id: null, message: '' });
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const { isDisabled, setSubmitting, startCooldown, getButtonText } = useSubmitCooldown(2);
  const { notifications, showNotification, removeNotification } = useNotification();

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    investor: '',
    location: '',
    area: '',
    budget: '',
    completedDate: '',
    thumbnailUrl: '',
    imageUrls: [] as string[],
    videoUrl: '',
    categoryId: '',
    architectureTypeId: '',
    interiorStyleId: '',
    status: 'PUBLISHED' as 'DRAFT' | 'PUBLISHED' | 'FEATURED',
    sections: [] as Array<{ id?: number; title: string; description: string; imageUrl: string; order: number }>,
  });

  useEffect(() => {
    fetchProjects();
    fetchCategories();
    fetchArchitectureTypes();
    fetchInteriorStyles();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects?admin=true', { cache: 'no-store' });
      const data = await response.json();
      setProjects(data);
      setFilteredProjects(data);
    } catch (error) {
      console.error('Error:', error);
    } finally { setLoading(false); }
  };

  useEffect(() => {
    let result = [...projects];

    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.location && p.location.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (filterCategory) {
      result = result.filter(p => p.categoryId === filterCategory);
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => {
        const dateA = a.completedDate ? new Date(a.completedDate).getTime() : 0;
        const dateB = b.completedDate ? new Date(b.completedDate).getTime() : 0;
        return dateB - dateA;
      });
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => {
        const dateA = a.completedDate ? new Date(a.completedDate).getTime() : 0;
        const dateB = b.completedDate ? new Date(b.completedDate).getTime() : 0;
        return dateA - dateB;
      });
    } else if (sortBy === 'popular') {
      result.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
    }

    setFilteredProjects(result);
  }, [projects, searchQuery, sortBy, filterCategory]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/project-categories', { cache: 'no-store' });
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchArchitectureTypes = async () => {
    try {
      const response = await fetch('/api/architecture-types', { cache: 'no-store' });
      const data = await response.json();
      setArchitectureTypes(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchInteriorStyles = async () => {
    try {
      const response = await fetch('/api/interior-styles', { cache: 'no-store' });
      const data = await response.json();
      setInteriorStyles(data);
    } catch (error) {
      console.error('Error:', error);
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

  const handleOpenModal = async (project?: Project) => {
    if (project) {
      setEditingProject(project);

      try {
        const response = await fetch(`/api/projects/${project.id}?admin=true`);
        const projectData = await response.json();

        setFormData({
          name: projectData.title || '',
          slug: projectData.slug || '',
          description: projectData.description || '',
          investor: projectData.investor || '',
          location: projectData.location || '',
          area: projectData.area?.toString() || '',
          budget: projectData.budget || '',
          completedDate: projectData.completedDate
            ? new Date(projectData.completedDate).toISOString().split('T')[0]
            : '',
          thumbnailUrl: projectData.thumbnailUrl || '',
          imageUrls: (projectData.imageUrls || []).filter((url: string) => url && url.trim() !== ''),
          videoUrl: projectData.videoUrl || '',
          categoryId: projectData.categoryId?.toString() || '',
          architectureTypeId: projectData.architectureTypeId?.toString() || '',
          interiorStyleId: projectData.interiorStyleId?.toString() || '',
          status: projectData.status || 'DRAFT',
          sections: (projectData.sections || []).map((s: any) => ({
            id: s.id,
            title: s.title,
            description: s.description,
            imageUrl: s.imageUrl,
            order: s.order,
          })),
        });
      } catch (error) {
        console.error('Error loading project details:', error);
        showNotification('error', 'Lỗi tải thông tin dự án');
      }
    } else {
      setEditingProject(null);
      setFormData({
        name: '',
        slug: '',
        description: '',
        investor: '',
        location: '',
        area: '',
        budget: '',
        completedDate: '',
        thumbnailUrl: '',
        imageUrls: [],
        videoUrl: '',
        categoryId: '',
        architectureTypeId: '',
        interiorStyleId: '',
        status: 'PUBLISHED',
        sections: [],
      });
    }
    setShowModal(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isGallery = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const uploadFormData = new FormData();
    uploadFormData.append('file', file);
    uploadFormData.append('type', 'image');

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });
      const data = await response.json();

      if (isGallery) {
        setFormData((prev) => ({
          ...prev,
          imageUrls: [...prev.imageUrls, data.url],
        }));
      } else {
        setFormData((prev) => ({ ...prev, thumbnailUrl: data.url }));
      }
    } catch (error) {
      console.error('Upload error:', error);
      showNotification('error', 'Lỗi tải ảnh lên');
    } finally {
      setUploading(false);
    }
  };

  const handleAddGalleryUrl = () => {
    if (!galleryUrlInput.trim()) {
      showNotification('error', 'Vui lòng nhập URL ảnh');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      imageUrls: [...prev.imageUrls, galleryUrlInput.trim()],
    }));
    setGalleryUrlInput('');
  };

  const handleRemoveGalleryImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index),
    }));
  };

  const handleRemoveThumbnail = () => {
    setFormData((prev) => ({ ...prev, thumbnailUrl: '' }));
  };

  const handleAddSection = () => {
    if (formData.sections.length >= 15) {
      showNotification('error', 'Tối đa 15 sections cho mỗi dự án');
      return;
    }

    setFormData((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          title: '',
          description: '',
          imageUrl: '',
          order: prev.sections.length,
        },
      ],
    }));
  };

  const handleRemoveSection = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== index).map((s, i) => ({ ...s, order: i })),
    }));
    showNotification('success', 'Đã xóa section');
  };

  const handleUpdateSection = (index: number, field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) =>
        i === index ? { ...s, [field]: value } : s
      ),
    }));
  };

  const handleSectionImageUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const uploadFormData = new FormData();
    uploadFormData.append('file', file);
    uploadFormData.append('type', 'image');

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });
      const data = await response.json();

      handleUpdateSection(index, 'imageUrl', data.url);
      showNotification('success', 'Tải ảnh section thành công!');
    } catch (error) {
      console.error('Upload error:', error);
      showNotification('error', 'Lỗi tải ảnh lên');
    } finally {
      setUploading(false);
    }
  };

  const moveSectionUp = (index: number) => {
    if (index === 0) return;
    setFormData((prev) => {
      const newSections = [...prev.sections];
      [newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]];
      return {
        ...prev,
        sections: newSections.map((s, i) => ({ ...s, order: i })),
      };
    });
  };

  const moveSectionDown = (index: number) => {
    if (index === formData.sections.length - 1) return;
    setFormData((prev) => {
      const newSections = [...prev.sections];
      [newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]];
      return {
        ...prev,
        sections: newSections.map((s, i) => ({ ...s, order: i })),
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      showNotification('error', 'Vui lòng nhập tên dự án');
      return;
    }
    if (!formData.slug.trim()) {
      showNotification('error', 'Vui lòng nhập slug');
      return;
    }
    if (!formData.thumbnailUrl.trim()) {
      showNotification('error', 'Vui lòng tải ảnh đại diện lên');
      return;
    }
    if (!formData.location.trim()) {
      showNotification('error', 'Vui lòng nhập địa điểm');
      return;
    }

    setSubmitting(true);
    try {
      const url = editingProject ? `/api/projects/${editingProject.id}` : '/api/projects';
      const method = editingProject ? 'PUT' : 'POST';

      if (formData.sections.length > 15) {
        showNotification('error', 'Tối đa 15 sections cho mỗi dự án');
        setSubmitting(false);
        return;
      }

      for (let i = 0; i < formData.sections.length; i++) {
        const section = formData.sections[i];
        if (!section.title.trim()) {
          showNotification('error', `Section ${i + 1}: Vui lòng nhập tiêu đề`);
          setSubmitting(false);
          return;
        }
        if (!section.description.trim()) {
          showNotification('error', `Section ${i + 1}: Vui lòng nhập mô tả`);
          setSubmitting(false);
          return;
        }
        if (!section.imageUrl.trim()) {
          showNotification('error', `Section ${i + 1}: Vui lòng tải ảnh lên`);
          setSubmitting(false);
          return;
        }
      }

      const payload = {
        ...formData,
        title: formData.name,
        investor: formData.investor || '',
        content: formData.description,
        sections: formData.sections,
      };

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        await fetchProjects();
        showNotification('success', 'Lưu dự án thành công!');
        startCooldown();
        setShowModal(false);
        setEditingProject(null);
      } else {
        const errorData = await response.json();
        console.error('Error response:', errorData);
        showNotification('error', errorData.error || 'Lỗi lưu dữ liệu');
      }
    } catch (error) {
      console.error('Error:', error);
      showNotification('error', 'Lỗi lưu dữ liệu');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    setConfirmDialog({ isOpen: true, id, message: 'Bạn có chắc muốn xóa dự án này?' });
  };

  const confirmDelete = async () => {
    const id = confirmDialog.id;
    setConfirmDialog({ isOpen: false, id: null, message: '' });
    if (!id) return;

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchProjects();
        showNotification('success', 'Xóa dự án thành công!');
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi xóa dữ liệu');
      }
    } catch (error) {
      console.error('Error:', error);
      showNotification('error', 'Lỗi xóa dữ liệu');
    }
  };

  const toggleSelection = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((selectedId) => selectedId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredProjects.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProjects.map((p) => p.id));
    }
  };

  const handleBulkAction = async (action: 'activate' | 'deactivate' | 'delete') => {
    if (selectedIds.length === 0) return;

    const confirmMessages = {
      activate: `Bạn có chắc muốn hiển thị ${selectedIds.length} dự án đã chọn?`,
      deactivate: `Bạn có chắc muốn ẩn ${selectedIds.length} dự án đã chọn?`,
      delete: `Bạn có chắc muốn xóa ${selectedIds.length} dự án đã chọn? Hành động này không thể hoàn tác!`,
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
            fetch(`/api/projects/${id}`, { method: 'DELETE' })
          )
        );
        showNotification('success', `Đã xóa ${selectedIds.length} dự án thành công!`);
      } else {
        const status = action === 'activate' ? 'PUBLISHED' : 'DRAFT';
        await Promise.all(
          selectedIds.map((id) =>
            fetch(`/api/projects/${id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ status }),
            })
          )
        );
        showNotification('success', action === 'activate' ? 'Hiển thị thành công!' : 'Ẩn thành công!');
      }
      await fetchProjects();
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
        <Notification key={notification.id} type={notification.type} message={notification.message} onClose={() => removeNotification(notification.id)} />
      ))}

      <ConfirmDialog isOpen={confirmDialog.isOpen} message={confirmDialog.message}
        onConfirm={confirmDialog.id ? confirmDelete : confirmBulkAction}
        onCancel={() => {
          setConfirmDialog({ isOpen: false, id: null, message: '' });
          setBulkAction(null);
        }}
        type="danger" />

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dự án</h1>
            <p className="text-gray-600 mt-1">Quản lý tất cả dự án <a href="https://www.canva.com/design/DAG9Wt3oMF8/4soO0WByz2gqZiHOfjoCZA/edit?utm_content=DAG9Wt3oMF8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" className='text-blue underline ml-1'>Chỉnh sửa ảnh tại đây</a></p>
          </div>
          <button onClick={() => handleOpenModal()} className="flex items-center space-x-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg transition-colors">
            <Plus className="w-5 h-5" />
            <span>Thêm Dự án</span>
          </button>
        </div>

        {selectedIds.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
            <span className="text-green-800 font-medium">Đã chọn {selectedIds.length} dự án</span>
            <div className="flex items-center space-x-2">
              <button onClick={() => handleBulkAction('activate')} className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors">
                <Eye className="w-4 h-4" />
                <span>Hiển thị</span>
              </button>
              <button onClick={() => handleBulkAction('deactivate')} className="flex items-center space-x-1 px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors">
                <EyeOff className="w-4 h-4" />
                <span>Ẩn</span>
              </button>
              <button onClick={() => handleBulkAction('delete')} className="flex items-center space-x-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors">
                <Trash2 className="w-4 h-4" />
                <span>Xóa</span>
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <input type="text" placeholder="Tìm kiếm theo tên, mô tả hoặc địa điểm..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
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
            Hiển thị {filteredProjects.length} / {projects.length} dự án
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-sm font-semibold text-gray-700 w-12">
                  <input type="checkbox" checked={selectedIds.length === filteredProjects.length && filteredProjects.length > 0} onChange={toggleSelectAll} className="w-4 h-4 text-green-600 rounded focus:ring-green-500" />
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thumbnail</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tên dự án</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Địa điểm</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Danh mục</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Lượt xem</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr key={project.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <input type="checkbox" checked={selectedIds.includes(project.id)} onChange={() => toggleSelection(project.id)} className="w-4 h-4 text-green-600 rounded focus:ring-green-500" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="relative w-20 h-14 rounded overflow-hidden">
                      {project.thumbnailUrl ? (
                        <Image src={project.thumbnailUrl} alt={project.name} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">
                          No image
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{project.name}</p>
                      {project.completedDate && (
                        <p className="text-xs text-gray-500 flex items-center mt-1">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(project.completedDate).toLocaleDateString('vi-VN')}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-600 text-sm">{project.location || '-'}</td>
                  <td className="py-3 px-4">
                    {project.category && (
                      <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">{project.category.name}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    <span className="flex items-center text-sm">
                      <Eye className="w-4 h-4 mr-1" />
                      {project.viewCount}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${project.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {project.status === 'PUBLISHED' ? 'Hiển thị' : 'Ẩn'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button onClick={() => handleOpenModal(project)} className="p-2 text-green-700 hover:bg-green-50 rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(project.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProjects.length === 0 && projects.length > 0 && (
            <div className="py-12 text-center text-gray-500">
              Không tìm thấy kết quả phù hợp
            </div>
          )}

          {projects.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              Chưa có dự án nào. Nhấn "Thêm Dự án" để tạo mới.
            </div>
          )}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-xl max-w-4xl w-full my-8">
              <div className="p-6 max-h-[85vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-4">{editingProject ? 'Chỉnh sửa Dự án' : 'Thêm Dự án mới'}</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tên dự án *</label>
                      <input type="text" value={formData.name} onChange={(e) => { const name = e.target.value; setFormData({ ...formData, name, slug: generateSlug(name) }); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Slug *</label>
                      <input type="text" value={formData.slug || ''} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Chủ đầu tư</label>
                      <input type="text" value={formData.investor || ''} onChange={(e) => setFormData({ ...formData, investor: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="Tên chủ đầu tư" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Địa điểm *</label>
                      <input type="text" value={formData.location || ''} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Diện tích</label>
                      <input type="text" value={formData.area || ''} onChange={(e) => setFormData({ ...formData, area: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="100m²" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ngân sách</label>
                      <input type="text" value={formData.budget || ''} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="500 triệu" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ngày hoàn thành</label>
                      <input type="date" value={formData.completedDate || ''} onChange={(e) => setFormData({ ...formData, completedDate: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Danh mục</label>
                      <select value={formData.categoryId || ''} onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
                        <option value="">-- Chọn danh mục --</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Kiểu kiến trúc</label>
                      <select value={formData.architectureTypeId || ''} onChange={(e) => setFormData({ ...formData, architectureTypeId: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
                        <option value="">-- Chọn kiểu kiến trúc --</option>
                        {architectureTypes.map((type) => (
                          <option key={type.id} value={type.id}>{type.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phong cách nội thất</label>
                      <select value={formData.interiorStyleId || ''} onChange={(e) => setFormData({ ...formData, interiorStyleId: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
                        <option value="">-- Chọn phong cách nội thất --</option>
                        {interiorStyles.map((style) => (
                          <option key={style.id} value={style.id}>{style.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">URL Video</label>
                      <input type="text" value={formData.videoUrl || ''} onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="/videos/project-1.mp4" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ảnh đại diện *</label>
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, false)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required={!formData.thumbnailUrl} disabled={uploading} />
                    {formData.thumbnailUrl && (
                      <div className="mt-2 relative w-full h-40 rounded-lg overflow-hidden group">
                        <Image src={formData.thumbnailUrl || '/images/page/section-4-noithat-1.jpg'} alt="Preview" fill className="object-cover" />
                        <button type="button" onClick={handleRemoveThumbnail} className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Thư viện ảnh</label>
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, true)} className="w-full px-3 py-2 border border-gray-300 rounded-lg" disabled={uploading} multiple />
                    {formData.imageUrls.length > 0 && (
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {formData.imageUrls.filter(url => url && url.trim() !== '').map((url, index) => (
                          <div key={index} className="relative w-full h-24 rounded overflow-hidden group">
                            <Image src={url} alt={`Gallery ${index + 1}`} fill className="object-cover" />
                            <button type="button" onClick={() => handleRemoveGalleryImage(index)} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-3 h-3" /></button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-3">
                      <label className="block text-sm font-medium text-gray-700">
                        Chi tiết dự án (Sections) - {formData.sections.length}/15
                      </label>
                      <button type="button" onClick={handleAddSection} disabled={formData.sections.length >= 15} className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                        <Plus className="w-4 h-4" />
                        <span>Thêm Section</span>
                      </button>
                    </div>

                    {formData.sections.length === 0 ? (
                      <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                        <p className="text-gray-500 mb-2">Chưa có section nào</p>
                        <p className="text-sm text-gray-400">Nhấn "Thêm Section" để tạo chi tiết dự án</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {formData.sections.map((section, index) => (
                          <div key={index} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                            <div className="flex justify-between items-center mb-3">
                              <h4 className="font-semibold text-gray-900">Section {index + 1}</h4>
                              <div className="flex items-center space-x-2">
                                <button type="button" onClick={() => moveSectionUp(index)} disabled={index === 0} className="p-1.5 text-gray-600 hover:bg-gray-200 rounded disabled:opacity-30 disabled:cursor-not-allowed" title="Di chuyển lên">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                  </svg>
                                </button>
                                <button type="button" onClick={() => moveSectionDown(index)} disabled={index === formData.sections.length - 1} className="p-1.5 text-gray-600 hover:bg-gray-200 rounded disabled:opacity-30 disabled:cursor-not-allowed" title="Di chuyển xuống">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                                <button type="button" onClick={() => handleRemoveSection(index)} className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Xóa section">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Tiêu đề *</label>
                                <input type="text" value={section.title} onChange={(e) => handleUpdateSection(index, 'title', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent text-sm" placeholder="Nhập tiêu đề section" />
                              </div>

                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Mô tả *</label>
                                <textarea value={section.description} onChange={(e) => handleUpdateSection(index, 'description', e.target.value)} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent text-sm" placeholder="Nhập mô tả section" />
                              </div>

                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Ảnh *</label>
                                <input type="file" accept="image/*" onChange={(e) => handleSectionImageUpload(index, e)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" disabled={uploading} />
                                {section.imageUrl && (
                                  <div className="mt-2 relative w-full h-32 rounded overflow-hidden">
                                    <Image src={section.imageUrl} alt={`Section ${index + 1}`} fill className="object-cover" />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
                    <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value as 'DRAFT' | 'PUBLISHED' | 'FEATURED' })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent">
                      <option value="DRAFT">Ẩn (Draft)</option>
                      <option value="PUBLISHED">Hiển thị (Published)</option>
                      <option value="FEATURED">Nổi bật (Featured)</option>
                    </select>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4 border-t">
                    <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50" disabled={uploading || isDisabled}>Hủy</button>
                    <button type="submit" className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg disabled:opacity-50" disabled={uploading || isDisabled}>{uploading ? 'Đang tải...' : getButtonText('Lưu', 'Đang lưu...')}</button>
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

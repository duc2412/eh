
'use client';

import { useState, useEffect } from 'react';
import { Save, Plus, X } from 'lucide-react';
import Notification from '@/components/Notification';
import { useNotification } from '@/hooks/useNotification';
import { useSubmitCooldown } from '@/hooks/useSubmitCooldown';

interface CompanyInfo {
  id: number;
  companyName: string;
  companySlogan?: string | null;
  companyDescription?: string | null;
  hotlines: string[];
  emails: string[];
  mainAddress: string;
  secondaryAddress?: string | null;
  workingHours?: string | null;
  website?: string | null;
  socialLinks?: any;
  thumbnailUrl?: string | null;
  thumbnailAlt?: string | null;
  thumbnailTitle?: string | null;
  totalEmployees?: number | null;
  totalEngineers?: number | null;
  totalArchitects?: number | null;
  totalProjects?: number | null;
}

export default function CompanyInfoPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const { notifications, showNotification, removeNotification } = useNotification();
  const { isDisabled, setSubmitting, startCooldown, getButtonText } = useSubmitCooldown(2);

  const [formData, setFormData] = useState({
    companyName: '',
    companySlogan: '',
    companyDescription: '',
    hotlines: [''],
    emails: [''],
    mainAddress: '',
    secondaryAddress: '',
    workingHours: '',
    website: '',
    thumbnailUrl: '',
    thumbnailAlt: '',
    thumbnailTitle: '',
    facebookUrl: '',
    zaloUrl: '',
    youtubeUrl: '',
    tiktokUrl: '',
    linkedinUrl: '',
    instagramUrl: '',
    xUrl: '',
    telegramUrl: '',
    totalEmployees: 0,
    totalEngineers: 0,
    totalArchitects: 0,
    totalProjects: 0,
  });

  useEffect(() => {
    fetchCompanyInfo();
  }, []);

  const fetchCompanyInfo = async () => {
    try {
      const response = await fetch('/api/company-info');
      const data = await response.json();

      if (data) {
        setCompanyInfo(data);
        // API returns transformed data for frontend, need to map back to admin form
        const socialLinks = data.social || data.socialLinks || {};
        setFormData({
          companyName: data.name || data.companyName || '',
          companySlogan: data.slogan || data.companySlogan || '',
          companyDescription: data.description || data.companyDescription || '',
          hotlines: data.hotlines?.length > 0 ? data.hotlines : [''],
          emails: data.emails?.length > 0 ? data.emails : [''],
          mainAddress: data.addresses?.main || data.mainAddress || '',
          secondaryAddress: data.addresses?.secondary || data.secondaryAddress || '',
          workingHours: data.workingHours || '',
          website: data.website || '',
          thumbnailUrl: data.thumbnail?.url || data.thumbnailUrl || '',
          thumbnailAlt: data.thumbnail?.alt || data.thumbnailAlt || '',
          thumbnailTitle: data.thumbnail?.title || data.thumbnailTitle || '',
          facebookUrl: socialLinks.facebook || '',
          zaloUrl: socialLinks.zalo || '',
          youtubeUrl: socialLinks.youtube || '',
          tiktokUrl: socialLinks.tiktok || '',
          linkedinUrl: socialLinks.linkedin || '',
          instagramUrl: socialLinks.instagram || '',
          xUrl: socialLinks.x || '',
          telegramUrl: socialLinks.telegram || '',
          totalEmployees: parseInt(data.stats?.totalEmployees || data.totalEmployees) || 0,
          totalEngineers: parseInt(data.stats?.totalEngineers || data.totalEngineers) || 0,
          totalArchitects: parseInt(data.stats?.totalArchitects || data.totalArchitects) || 0,
          totalProjects: parseInt(data.stats?.totalProjects || data.totalProjects) || 0,
        });
      }
    } catch (error) {
      console.error('Error fetching company info:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      showNotification('error', 'Vui lòng chọn file ảnh');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showNotification('error', 'Ảnh quá lớn. Vui lòng chọn ảnh nhỏ hơn 5MB');
      return;
    }

    setUploading(true);

    try {
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);
      uploadFormData.append('type', 'image');

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      if (response.ok) {
        const data = await response.json();

        // Tự động tạo alt và title tối ưu SEO
        const companyName = formData.companyName || 'Nguyen Minh Khang Architects';
        const autoAlt = `${companyName} - Đội ngũ kiến trúc sư và kỹ sư thi công xây dựng trọn gói`;
        const autoTitle = `Công ty thiết kế và thi công ${companyName}`;

        setFormData({
          ...formData,
          thumbnailUrl: data.url,
          thumbnailAlt: formData.thumbnailAlt || autoAlt,
          thumbnailTitle: formData.thumbnailTitle || autoTitle,
        });

        showNotification('success', 'Tải ảnh thành công!');
      } else {
        const error = await response.json();
        showNotification('error', error.error || 'Lỗi tải ảnh');
      }
    } catch (error) {
      console.error('Error uploading thumbnail:', error);
      showNotification('error', 'Lỗi tải ảnh');
    } finally {
      setUploading(false);
    }
  };

  const handleAddHotline = () => {
    setFormData({ ...formData, hotlines: [...formData.hotlines, ''] });
  };

  const handleRemoveHotline = (index: number) => {
    const newHotlines = formData.hotlines.filter((_, i) => i !== index);
    setFormData({ ...formData, hotlines: newHotlines.length > 0 ? newHotlines : [''] });
  };

  const handleHotlineChange = (index: number, value: string) => {
    const newHotlines = [...formData.hotlines];
    newHotlines[index] = value;
    setFormData({ ...formData, hotlines: newHotlines });
  };

  const handleAddEmail = () => {
    setFormData({ ...formData, emails: [...formData.emails, ''] });
  };

  const handleRemoveEmail = (index: number) => {
    const newEmails = formData.emails.filter((_, i) => i !== index);
    setFormData({ ...formData, emails: newEmails.length > 0 ? newEmails : [''] });
  };

  const handleEmailChange = (index: number, value: string) => {
    const newEmails = [...formData.emails];
    newEmails[index] = value;
    setFormData({ ...formData, emails: newEmails });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSubmitting(true);

    try {
      const payload = {
        companyName: formData.companyName,
        companySlogan: formData.companySlogan || null,
        companyDescription: formData.companyDescription || null,
        hotlines: formData.hotlines.filter((h) => h.trim() !== ''),
        emails: formData.emails.filter((e) => e.trim() !== ''),
        mainAddress: formData.mainAddress,
        secondaryAddress: formData.secondaryAddress || null,
        workingHours: formData.workingHours || null,
        website: formData.website || null,
        thumbnailUrl: formData.thumbnailUrl || null,
        thumbnailAlt: formData.thumbnailAlt || null,
        thumbnailTitle: formData.thumbnailTitle || null,
        socialLinks: {
          facebook: formData.facebookUrl || null,
          zalo: formData.zaloUrl || null,
          youtube: formData.youtubeUrl || null,
          tiktok: formData.tiktokUrl || null,
          linkedin: formData.linkedinUrl || null,
          instagram: formData.instagramUrl || null,
          x: formData.xUrl || null,
          telegram: formData.telegramUrl || null,
        },
        totalEmployees: formData.totalEmployees || null,
        totalEngineers: formData.totalEngineers || null,
        totalArchitects: formData.totalArchitects || null,
        totalProjects: formData.totalProjects || null,
      };

      const response = await fetch('/api/company-info', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        showNotification('success', 'Đã lưu thông tin công ty thành công!');
        await fetchCompanyInfo();
        startCooldown();
      } else {
        const data = await response.json();
        showNotification('error', data.error || 'Lỗi lưu dữ liệu');
      }
    } catch (error) {
      console.error('Error saving company info:', error);
      showNotification('error', 'Lỗi lưu dữ liệu');
    } finally {
      setSaving(false);
      setSubmitting(false);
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

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Thông tin Công ty</h1>
            <p className="text-gray-600 mt-1">Cập nhật thông tin liên hệ và giới thiệu công ty</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-6">
          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Thông tin cơ bản</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tên công ty *</label>
                <input type="text" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slogan</label>
                <input type="text" value={formData.companySlogan} onChange={(e) => setFormData({ ...formData, companySlogan: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="Slogan công ty..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Giới thiệu</label>
                <textarea value={formData.companyDescription} onChange={(e) => setFormData({ ...formData, companyDescription: e.target.value })} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="Mô tả về công ty..." />
              </div>
            </div>
          </div>

          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Ảnh đại diện công ty</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tải ảnh lên</label>
                <input type="file" accept="image/*" onChange={handleThumbnailUpload} disabled={uploading} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100 disabled:opacity-50" />
                <p className="text-xs text-gray-500 mt-1">
                  {uploading ? 'Đang tải lên...' : 'Chọn ảnh (tối đa 5MB). Alt và Title sẽ tự động tạo cho SEO.'}
                </p>
              </div>

              {formData.thumbnailUrl && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">URL ảnh</label>
                    <input type="text" value={formData.thumbnailUrl} readOnly className="px-3 py-2 border border-gray-300 w-full rounded-lg bg-gray-50 text-gray-600" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Alt text (SEO) *</label>
                    <input type="text" value={formData.thumbnailAlt} onChange={e => setFormData({ ...formData, thumbnailAlt: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="Mô tả ảnh cho công cụ tìm kiếm" />
                    <p className="text-xs text-gray-500 mt-1">Đã tự động tạo tối ưu SEO. Có thể chỉnh sửa.</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title attribute (hiển thị khi hover)</label>
                    <input type="text" value={formData.thumbnailTitle} onChange={e => setFormData({ ...formData, thumbnailTitle: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="Tiêu đề khi hover chuột" />
                    <p className="text-xs text-gray-500 mt-1">Đã tự động tạo. Có thể chỉnh sửa.</p>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Xem trước</label>
                    <div className="relative w-full max-w-md h-100 rounded-lg overflow-hidden border border-gray-300">
                      <img src={formData.thumbnailUrl} alt={formData.thumbnailAlt || 'Preview'} title={formData.thumbnailTitle} className="w-full h-full object-cover" onError={e => { e.currentTarget.src = '/images/page/image-not-found.jpg'; }} />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Thông tin liên hệ</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hotlines</label>
                {formData.hotlines.map((hotline, index) => (
                  <div key={index} className="flex space-x-2 mb-2">
                    <input type="text" value={hotline} onChange={(e) => handleHotlineChange(index, e.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="0123456789" />
                    {formData.hotlines.length > 1 && (
                      <button type="button" onClick={() => handleRemoveHotline(index)} className="px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"><X className="w-4 h-4" /></button>
                    )}
                  </div>
                ))}
                <button type="button" onClick={handleAddHotline} className="flex items-center space-x-1 text-green-700 hover:text-green-800 text-sm"><Plus className="w-4 h-4" /><span>Thêm hotline</span></button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Emails</label>
                {formData.emails.map((email, index) => (
                  <div key={index} className="flex space-x-2 mb-2">
                    <input type="email" value={email} onChange={(e) => handleEmailChange(index, e.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="email@company.com" />
                    {formData.emails.length > 1 && (
                      <button type="button" onClick={() => handleRemoveEmail(index)} className="px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"><X className="w-4 h-4" /></button>
                    )}
                  </div>
                ))}
                <button type="button" onClick={handleAddEmail} className="flex items-center space-x-1 text-green-700 hover:text-green-800 text-sm"><Plus className="w-4 h-4" /><span>Thêm email</span></button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ chính *</label>
                <input type="text" value={formData.mainAddress} onChange={(e) => setFormData({ ...formData, mainAddress: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" required placeholder="123 Đường ABC, Quận XYZ, TP. HCM" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ phụ</label>
                <input type="text" value={formData.secondaryAddress} onChange={(e) => setFormData({ ...formData, secondaryAddress: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="456 Đường DEF, Quận UVW, Hà Nội" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Giờ làm việc</label>
                <input type="text" value={formData.workingHours} onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="T2 - T7: 8:00 - 17:30" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                <input type="url" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://www.example.com" />
              </div>
            </div>
          </div>

          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Mạng xã hội</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
                <input type="url" value={formData.facebookUrl} onChange={(e) => setFormData({ ...formData, facebookUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://facebook.com/yourpage" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Zalo URL</label>
                <input type="url" value={formData.zaloUrl} onChange={(e) => setFormData({ ...formData, zaloUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://zalo.me/yourpage" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL</label>
                <input type="url" value={formData.youtubeUrl} onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://youtube.com/yourchannel" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">TikTok URL</label>
                <input type="url" value={formData.tiktokUrl} onChange={(e) => setFormData({ ...formData, tiktokUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://tiktok.com/@yourpage" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
                <input type="url" value={formData.linkedinUrl} onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://linkedin.com/company/yourpage" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
                <input type="url" value={formData.instagramUrl} onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://instagram.com/yourpage" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">X (Twitter) URL</label>
                <input type="url" value={formData.xUrl} onChange={(e) => setFormData({ ...formData, xUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://x.com/yourpage" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telegram URL</label>
                <input type="url" value={formData.telegramUrl} onChange={(e) => setFormData({ ...formData, telegramUrl: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" placeholder="https://t.me/yourpage" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Thống kê</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tổng số nhân viên</label>
                <input type="number" value={formData.totalEmployees} onChange={(e) => setFormData({ ...formData, totalEmployees: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" min="0" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số kỹ sư</label>
                <input type="number" value={formData.totalEngineers} onChange={(e) => setFormData({ ...formData, totalEngineers: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" min="0" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số kiến trúc sư</label>
                <input type="number" value={formData.totalArchitects} onChange={(e) => setFormData({ ...formData, totalArchitects: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" min="0" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tổng số dự án</label>
                <input type="number" value={formData.totalProjects} onChange={(e) => setFormData({ ...formData, totalProjects: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent" min="0" />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button type="submit" disabled={saving} className="flex items-center space-x-2 px-6 py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg disabled:opacity-50 transition-colors"><Save className="w-5 h-5" /><span>{saving ? 'Đang lưu...' : 'Lưu thay đổi'}</span></button>
          </div>
        </form>
      </div>
    </>
  );
}

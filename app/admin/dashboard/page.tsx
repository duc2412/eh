import { getAllProjects, getAllNews, getAllHeroSlides, getAllInteriorStyles, getAllArchitectureTypes } from '@/lib/data-service';
import { TrendingUp, Briefcase, Newspaper, Image, Palette, Building2 } from 'lucide-react';

export default async function AdminDashboard() {
  const [projects, news, heroSlides, interiorStyles, architectureTypes] = await Promise.all([
    getAllProjects(),
    getAllNews(),
    getAllHeroSlides(),
    getAllInteriorStyles(),
    getAllArchitectureTypes(),
  ]);

  const stats = [
    { title: 'Tổng Dự án', value: projects.length, icon: Briefcase, color: 'bg-green-700', },
    { title: 'Tin tức', value: news.length, icon: Newspaper, color: 'bg-green-600', },
    { title: 'Hero Slides', value: heroSlides.length, icon: Image, color: 'bg-green-700', },
    { title: 'Phong cách Nội thất', value: interiorStyles.length, icon: Palette, color: 'bg-green-600', },
    { title: 'Kiểu Kiến trúc', value: architectureTypes.length, icon: Building2, color: 'bg-green-700', },
    { title: 'Lượt xem Dự án', value: projects.reduce((sum: number, p: any) => sum + (p.viewCount || 0), 0), icon: TrendingUp, color: 'bg-green-600', },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Tổng quan quản lý website</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Dự án gần đây</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tên dự án</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Địa điểm</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Lượt xem</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {projects.slice(0, 5).map((project: any) => (
                <tr key={project.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{project.title}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{project.location}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{project.viewCount || 0}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${project.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {project.status === 'PUBLISHED' ? 'Hiển thị' : 'Ẩn'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Tin tức gần đây</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tiêu đề</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Ngày xuất bản</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Lượt xem</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {news.slice(0, 5).map((article: any) => (
                <tr key={article.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{article.title}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{new Date(article.publishedAt).toLocaleDateString('vi-VN')}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{article.viewCount || 0}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${article.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {article.status === 'PUBLISHED' ? 'Hiển thị' : 'Ẩn'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

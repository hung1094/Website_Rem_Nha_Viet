import React, { useEffect, useState } from 'react';
import { Row, Col, Button, Empty, Spin, Modal, Tabs, Rate, Avatar, Divider } from 'antd';
import { MapPin, Calendar, Building2, Maximize2, Sparkles, Image, Video, MessageSquare, ExternalLink, Eye, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import constructionService from '../../services/constructionService';

const Construction = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeProject, setActiveProject] = useState(null);
  const [previewImage, setPreviewImage] = useState('');

  // States phục vụ bộ lọc tìm kiếm đa điều kiện chuẩn trang sản phẩm
  const [searchText, setSearchText] = useState('');

  const imageBaseUrl = import.meta.env.VITE_IMAGE_URL || 'http://localhost:5000/uploads';

  useEffect(() => {
    constructionService.getAll()
      .then(res => {
        if (res.success) setProjects(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Hàm bóc tách id video Youtube để nhúng iframe tự động
  const getYoutubeEmbed = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const handleOpenAlbum = async (id) => {
    try {
      const res = await constructionService.getById(id);
      if (res.success) {
        setActiveProject(res.data);
        setPreviewImage(res.data.cover_image);
      }
    } catch (err) {
      console.error("Không thể tải chi tiết công trình!");
    }
  };

  // Logic lọc tìm kiếm công trình động theo Tên dự án hoặc Địa chỉ
  const filteredProjects = projects.filter(proj => {
    const matchesSearch = proj.title.toLowerCase().includes(searchText.toLowerCase()) || 
                          proj.location.toLowerCase().includes(searchText.toLowerCase());
    return matchesSearch;
  });

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><Spin size="large" description="Đang mở hộp tư liệu nghiệm thu thực tế..." /></div>;

  const modalAlbum = activeProject 
    ? [activeProject.cover_image, ...(Array.isArray(activeProject.images) ? activeProject.images : [])] 
    : [];

  return (
    <div className="bg-transparent min-h-screen py-12 animate-in fade-in duration-500">
      
      {/* 1. TIÊU ĐỀ PHÂN HỆ PHONG CÁST LUXURY ĐỒNG BỘ 100% */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 font-bold text-xs uppercase tracking-widest mb-4">
          <Sparkles size={13} fill="currentColor" /> Tư liệu nghiệm thu thực chiến
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none">
          CÔNG TRÌNH THỰC TẾ
        </h1>
        <p className="text-slate-400 font-medium mt-3 text-sm sm:text-base leading-relaxed">
          Hình ảnh và tư liệu video ghi nhận chân thực trực tiếp tại các căn hộ, biệt thự cao cấp đã nghiệm thu và bàn giao hệ rèm hoàn thiện.
        </p>
      </div>

      {/* 2. THANH BỘ LỌC CHUẨN GLASSMORPHISM VỚI Ô TÌM KIẾM CO GIÃN THÔNG MINH */}
      <div className="glass-card p-4 sm:p-5 mb-12 flex flex-col sm:flex-row gap-4 justify-between items-center shadow-xl shadow-blue-500/5">
        <div className="text-slate-700 font-black text-xs uppercase tracking-wider pl-2 hidden sm:block">
          Danh mục nhật ký thi công ({filteredProjects.length})
        </div>
        
        {/* Ô Tìm kiếm nhanh phong cách kính mờ */}
        <div className="relative w-full sm:w-80 flex-shrink-0 ml-auto">
          <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Tìm kiếm dự án, chung cư..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full h-11 pl-11 pr-10 rounded-full bg-white/60 focus:bg-white border border-white/60 focus:border-blue-400 focus:outline-hidden text-sm font-semibold text-slate-700 placeholder:text-slate-400 shadow-xs transition-all"
          />
          {searchText && (
            <button 
              onClick={() => setSearchText('')}
              className="absolute inset-y-0 right-4 flex items-center text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              Xóa
            </button>
          )}
        </div>
      </div>

      {/* 3. LƯỚI KHÔNG GIAN CÔNG TRÌNH KHỚP THEO CORE DESIGN CARD SẢN PHẨM */}
      {filteredProjects.length > 0 ? (
        <Row gutter={[24, 32]}>
          {filteredProjects.map(proj => (
            <Col xs={24} sm={12} md={8} lg={8} key={proj.id}>
              <div 
                onClick={() => handleOpenAlbum(proj.id)}
                className="group bg-white rounded-[28px] p-3 border border-white/60 hover:border-blue-200/60 shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full cursor-pointer"
              >
                
                
                <div className="relative overflow-hidden rounded-[22px] h-72 bg-slate-50 flex-shrink-0">
                  <img
                    alt={proj.title}
                    src={`${imageBaseUrl}/${proj.cover_image}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Rèm+Nhà+Việt'; }}
                  />
                  
              
                  <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-all duration-300">
                      <Eye size={20} />
                    </div>
                  </div>

                  {/* Tag trạng thái Media lơ lửng góc trên */}
                  {(proj.video_file || proj.youtube_url || proj.tiktok_url) ? (
                    <div className="absolute top-3 right-3 bg-red-600 text-white px-2.5 py-1 rounded-full flex items-center gap-1 text-[10px] font-bold shadow-xs z-10">
                      <Video size={11} fill="currentColor" /> Media Clip
                    </div>
                  ) : (
                    <div className="absolute top-3 right-3 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-bold text-blue-600 border border-white/40 shadow-xs z-10">
                      <Image size={11} /> Thực tế
                    </div>
                  )}
                </div>

                {/* Vùng văn bản thông số sản phẩm - CĂN GIỮA TOÀN BỘ PHOM CHUẨN */}
                <div className="p-4 pt-5 flex flex-col flex-grow justify-between text-center space-y-3">
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center justify-center gap-1">
                      <Calendar size={12} className="text-blue-500" /> {proj.date_string}
                    </div>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-blue-600 transition duration-300 line-clamp-1 m-0 uppercase tracking-tight">
                      {proj.title}
                    </h3>
                    <div className="text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-0.5 line-clamp-1">
                      <MapPin size={12} className="text-rose-500 flex-shrink-0" /> {proj.location.split(',')[0]}
                    </div>
                  </div>
                  
                  {/* Khối đáy thay cho Price: Hiển thị hệ rèm dập sóng */}
                  <div className="pt-2 border-t border-slate-50 flex justify-center">
                    <span className="text-blue-600 font-black text-xs uppercase tracking-wider bg-blue-50/60 px-3 h-7 rounded-full border border-blue-100/30 flex items-center justify-center">
                      {proj.type.split(' ')[0]} {proj.type.split(' ')[1] || 'Cao Cấp'}
                    </span>
                  </div>
                </div>

              </div>
            </Col>
          ))}
        </Row>
      ) : (
        <div className="glass-card py-20 text-center shadow-inner">
          <Empty description={<span className="text-slate-400 font-bold text-sm">Không tìm thấy album công trình nào khớp với từ khóa của bạn.</span>} />
        </div>
      )}

      {/* POPUP MODAL ĐA PHƯƠNG TIỆN KÍNH MỜ */}
      {activeProject && (
        <Modal
          open={!!activeProject}
          footer={null}
          onCancel={() => setActiveProject(null)}
          destroyOnClose
          width={850}
          centered
          title={<div className="pb-1 border-b border-slate-100"><span className="font-black text-slate-800 uppercase text-xs tracking-wider flex items-center gap-2"><Sparkles size={14} className="text-blue-600" /> Dự án nghiệm thu: {activeProject.title}</span></div>}
        >
          <Tabs
            defaultActiveKey="photos"
            className="mt-2"
            items={[
              {
                key: 'photos',
                label: <span className="flex items-center gap-1 font-bold text-xs uppercase tracking-wide text-slate-700"><Image size={14}/>Album ảnh</span>,
                children: (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
                    <div className="lg:col-span-5 space-y-4">
                      {/* Ảnh trong chi tiết popup cũng ép sang tỉ lệ vàng 3/4 và phủ kín sang trọng */}
                      <div className="relative overflow-hidden rounded-[26px] border border-white/60 bg-slate-50 shadow-md group/img aspect-[3/4]">
                        <img src={`${imageBaseUrl}/${previewImage}`} alt={activeProject.title} className="w-full h-full object-cover transition-all duration-500" onError={(e) => { e.target.src = 'https://placehold.co/600x800?text=Premium+Curtain'; }} />
                        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-black text-blue-600 border border-white/40 shadow-xs uppercase tracking-wider z-10">
                          <Sparkles size={12} fill="currentColor" /> Nghiệm thu thực tế
                        </div>
                      </div>
                      {modalAlbum.length > 1 && (
                        <div className="space-y-2">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><Eye size={12} /> Click để xem các góc vải thực tế:</span>
                          <div className="flex flex-wrap gap-2.5 pt-1 overflow-x-auto pb-2 custom-scrollbar">
                            {modalAlbum.map((img, index) => (
                              <button key={index} type="button" onClick={() => setPreviewImage(img)} className={`w-18 h-18 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white p-0 shadow-xs flex-shrink-0 ${previewImage === img ? 'border-blue-600 scale-105 shadow-md shadow-blue-500/10' : 'border-white/80 opacity-65 hover:opacity-100'}`}><img src={`${imageBaseUrl}/${img}`} alt="slide" className="w-full h-full object-cover" /></button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="lg:col-span-7 space-y-5">
                      <div className="space-y-1.5">
                        <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50/60 px-3 py-1 rounded-full border border-blue-100/50 inline-block">Bàn giao thực tế</span>
                        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight m-0 uppercase pt-1">{activeProject.title}</h2>
                        <div className="text-[11px] font-semibold text-slate-500 flex items-start gap-1 leading-relaxed pt-1"><MapPin size={13} className="text-rose-500 flex-shrink-0 mt-0.5" /> {activeProject.location}</div>
                      </div>
                      <Divider className="my-0 border-slate-100" />
                      <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Thông số dự án bàn giao</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/40 border border-white/60 rounded-xl p-3 flex items-center gap-2.5 shadow-xs">
                            <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-600 flex items-center justify-center flex-shrink-0"><Building2 size={15} /></div>
                            <div><div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Hệ thống</div><div className="text-xs font-black text-slate-800 truncate max-w-[150px]">{activeProject.type}</div></div>
                          </div>
                          <div className="bg-white/40 border border-white/60 rounded-xl p-3 flex items-center gap-2.5 shadow-xs">
                            <div className="w-8 h-8 rounded-lg bg-emerald-600/10 text-emerald-600 flex items-center justify-center flex-shrink-0"><Image size={15} /></div>
                            <div><div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Chất liệu vải</div><div className="text-xs font-black text-slate-800 truncate max-w-[150px]">{activeProject.fabric}</div></div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1"><Sparkles size={12} className="text-amber-500" /> Nội dung tóm tắt thi công</h3>
                        <p className="text-slate-600 leading-relaxed text-xs whitespace-pre-line bg-white/40 p-4 rounded-xl border border-white/60 shadow-xs m-0 font-medium">{activeProject.description || "Tư liệu nghiệm thu ghi nhận trực tiếp tại căn hộ khách hàng."}</p>
                      </div>
                    </div>
                  </div>
                )
              },
              {
                key: 'videos',
                label: <span className="flex items-center gap-1 font-bold text-xs uppercase tracking-wide text-slate-700"><Video size={14}/>Video thực tế</span>,
                children: (
                  <div className="pt-2 space-y-4">
                    {activeProject.video_file && (
                      <div className="rounded-2xl overflow-hidden bg-black aspect-video border border-slate-900 shadow-xl max-w-2xl mx-auto">
                        <video src={`${imageBaseUrl}/${activeProject.video_file}`} controls className="w-full h-full" />
                      </div>
                    )}
                    {getYoutubeEmbed(activeProject.youtube_url) && (
                      <div className="rounded-2xl overflow-hidden bg-slate-100 aspect-video shadow-xl max-w-2xl mx-auto">
                        <iframe src={getYoutubeEmbed(activeProject.youtube_url)} title="YouTube Video" className="w-full h-full border-none" allowFullScreen />
                      </div>
                    )}
                    {activeProject.tiktok_url && (
                      <div className="text-center pt-2">
                        <Button type="default" icon={<ExternalLink size={15} />} onClick={() => window.open(activeProject.tiktok_url, '_blank')} className="h-11 rounded-xl font-bold text-xs uppercase tracking-wider border-slate-200 hover:text-red-500">Xem Clip Đánh Giá Trên TikTok</Button>
                      </div>
                    )}
                    {!activeProject.video_file && !activeProject.youtube_url && !activeProject.tiktok_url && (
                      <Empty description="Công trình này không đính kèm file video review." />
                    )}
                  </div>
                )
              },
              {
                key: 'reviews',
                label: <span className="flex items-center gap-1 font-bold text-xs uppercase tracking-wide text-slate-700"><MessageSquare size={14}/>Cảm nhận chủ nhà ({activeProject.reviews?.length || 0})</span>,
                children: (
                  <div className="pt-2 space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                    {activeProject.reviews && activeProject.reviews.length > 0 ? (
                      activeProject.reviews.map((rev) => (
                        <div key={rev.id} className="bg-slate-50/80 border border-slate-100 rounded-xl p-4 space-y-2">
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                              <Avatar size={36} className="bg-blue-600 text-white font-bold uppercase">{rev.customer_name.charAt(0)}</Avatar>
                              <div>
                                <div className="text-xs font-black text-slate-800 uppercase tracking-wide">{rev.customer_name}</div>
                                <div className="text-[10px] text-slate-400 font-medium mt-0.5">Chủ căn hộ bàn giao</div>
                              </div>
                            </div>
                            <Rate disabled defaultValue={rev.rating} className="!text-xs" />
                          </div>
                          <p className="text-xs font-medium text-slate-600 leading-relaxed italic m-0 pl-11">" {rev.comment} "</p>
                        </div>
                      ))
                    ) : (
                      <Empty description="Đội ngũ kỹ thuật viên đang cập nhật phản hồi bằng văn bản của công trình này!" />
                    )}
                  </div>
                )
              }
            ]}
          />
        </Modal>
      )}
    </div>
  );
};

export default Construction;
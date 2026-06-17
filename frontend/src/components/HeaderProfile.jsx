import React from 'react';
import { Dropdown, Avatar, message } from 'antd';
import { useNavigate, Link } from 'react-router-dom';
import { User, LogOut, LayoutDashboard, Settings } from 'lucide-react';

const HeaderProfile = () => {
  const navigate = useNavigate();
  
  // Lấy dữ liệu người dùng thời gian thực
  const user = JSON.parse(localStorage.getItem('user')) || {};

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    message.success('Đã đăng xuất tài khoản thành công!');
    navigate('/');
  };

  // Cấu trúc danh sách menu thả xuống chuẩn Ant Design v5
  const items = [
    {
      key: 'profile',
      label: (
        <Link to="/profile" className="flex items-center gap-2 px-1 py-1.5 font-bold text-slate-700 text-xs uppercase tracking-wider">
          <User size={14} className="text-blue-500" /> Thông tin cá nhân
        </Link>
      ),
    },
    // Nếu tài khoản là admin hoặc staff thì hiển thị thêm nút chuyển nhanh về Dashboard
    ...(user.role === 'admin' || user.role === 'staff'
      ? [
          {
            key: 'admin_panel',
            label: (
              <Link to="/admin" className="flex items-center gap-2 px-1 py-1.5 font-bold text-blue-600 text-xs uppercase tracking-wider">
                <LayoutDashboard size={14} /> Trang quản trị
              </Link>
            ),
          },
        ]
      : []),
    {
      type: 'divider',
    },
    {
      key: 'logout',
      danger: true,
      label: (
        <div onClick={handleLogout} className="flex items-center gap-2 px-1 py-1.5 font-black text-xs uppercase tracking-wider cursor-pointer">
          <LogOut size={14} /> Đăng xuất
        </div>
      ),
    },
  ];

  return (
    <Dropdown
      menu={{ items }}
      placement="bottomRight"
      arrow={{ pointAtCenter: true }}
      overlayClassName="glass-profile-dropdown"
    >
      <div className="flex items-center gap-2.5 pl-2 cursor-pointer select-none group">
        {/* Khối Avatar bo tròn đồng điệu ngôn ngữ thiết kế kính mờ */}
        <Avatar 
          src={user.avatar ? `${import.meta.env.VITE_IMAGE_URL}/${user.avatar}` : null}
          icon={!user.avatar && <User size={16} />}
          className="bg-white/20 text-white border border-white/40 shadow-md group-hover:scale-105 transition-all w-9 h-9 flex items-center justify-center rounded-xl"
        />
        <div className="hidden sm:block leading-tight text-left">
          <div className="text-white font-black text-xs uppercase tracking-wider max-w-[120px] truncate">
            {user.full_name || user.username}
          </div>
          <div className="text-sky-100 text-[9px] font-bold uppercase tracking-widest opacity-70">
            {user.role}
          </div>
        </div>
      </div>
    </Dropdown>
  );
};

export default HeaderProfile;
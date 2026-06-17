const userService = require('./userService');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authService = {
    // Logic Đăng ký
    register: async (data) => {
        // Kiểm tra tồn tại
        const existingUser = await userService.getByUsername(data.username);
        if (existingUser) throw new Error('Tên đăng nhập đã tồn tại!');

        // Băm mật khẩu
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        return await userService.create({ ...data, password: hashedPassword });
    },

    // Logic Đăng nhập
    login: async (username, password) => {
        const user = await userService.getByUsername(username);
        if (!user) throw new Error('Tài khoản không tồn tại!');
        if (user.status === 0) throw new Error('Tài khoản đã bị khóa!');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error('Mật khẩu không chính xác!');

        // Tạo JWT
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET || 'secret_key_2026',
            { expiresIn: '24h' }
        );

        return { token, user: { id: user.id, full_name: user.full_name, role: user.role, avatar: user.avatar } };
    }
};

module.exports = authService;
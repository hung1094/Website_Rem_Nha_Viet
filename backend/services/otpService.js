const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const otpService = {
  // Hàm sinh ngẫu nhiên mã OTP 6 chữ số
  generateOTP: () => Math.floor(100000 + Math.random() * 900000).toString(),

  // Luồng 1: Xử lý đóng gói template HTML và gửi Email
  sendEmailOTP: async (email, otpCode) => {
    const mailOptions = {
      from: `"RÈM NHÀ VIỆT" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `[Rèm Nhà Việt] - Mã xác thực đăng ký tài khoản mới`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 500px; margin: auto; border: 1px solid #e9ecef; border-radius: 16px;">
          <h2 style="color: #2563eb; text-align: center;">XÁC THỰC TÀI KHOẢN MỚI</h2>
          <p>Chào mừng bạn đến với <b>Rèm Nhà Việt</b>. Mã xác thực (OTP) kích hoạt tài khoản của bạn là:</p>
          <div style="background: #f1f3f5; padding: 15px; text-align: center; font-size: 26px; font-weight: 900; letter-spacing: 6px; color: #2563eb; border-radius: 12px; margin: 20px 0;">
            ${otpCode}
          </div>
          <p style="font-size: 11px; color: #868e96; font-style: italic; text-align: center;">* Mã OTP có hiệu lực trong vòng 5 phút. Vui lòng tuyệt đối không chia sẻ mã này với bất kỳ ai để bảo mật thông tin.</p>
        </div>
      `
    };
    return transporter.sendMail(mailOptions);
  },

  // Luồng 2: Xử lý gửi SMS tư liệu thực tế (Chờ nhúng API Brandname)
  sendSMSOTP: async (phone, otpCode) => {
    console.log(`[SMS AUTHENTICATION] Gửi OTP ${otpCode} về số điện thoại: ${phone}`);
    return true;
  }
};

module.exports = otpService;
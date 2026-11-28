class NhanVien {
  constructor(
    taiKhoan,
    hoTen,
    email,
    matKhau,
    ngayLam,
    luongCB,
    chucVu,
    gioLam,
  ) {
    this.taiKhoan = taiKhoan;
    this.hoTen = hoTen;
    this.email = email;
    this.matKhau = matKhau;
    this.ngayLam = ngayLam;
    this.luongCB = luongCB;
    this.chucVu = chucVu;
    this.gioLam = gioLam;
    this.tongLuong = 0;
    this.loaiNV = "";
  }

  /**
   * Tính tổng lương theo chức vụ
   *  + Giám đốc (Sếp): lương cơ bản * 3
   *  + Trưởng phòng: lương cơ bản * 2
   *  + Nhân viên: lương cơ bản * 1
   */
  tinhTongLuong() {
    const luong = Number(this.luongCB);

    if (this.chucVu === "Sếp" || this.chucVu === "Giám đốc") {
      this.tongLuong = luong * 3;
    } else if (this.chucVu === "Trưởng phòng") {
      this.tongLuong = luong * 2;
    } else {
      this.tongLuong = luong;
    }
  }

  /**
   * Xếp loại nhân viên theo giờ làm
   *  + >= 192: Xuất sắc
   *  + >= 176: Giỏi
   *  + >= 160: Khá
   *  + < 160 : Trung bình
   */
  xepLoai() {
    const gio = Number(this.gioLam);

    if (gio >= 192) {
      this.loaiNV = "Xuất sắc";
    } else if (gio >= 176) {
      this.loaiNV = "Giỏi";
    } else if (gio >= 160) {
      this.loaiNV = "Khá";
    } else {
      this.loaiNV = "Trung bình";
    }
  }
}

export default NhanVien;

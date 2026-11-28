class DanhSachNhanVien {
  constructor() {
    this.arr = [];
  }

  add(nhanVien) {
    this.arr.push(nhanVien);
  }

  /**
   * B1. tạo biến index = -1
   * B2. duyệt mảng
   *  B2.1. lấy nhanVien = arr[i]
   *  B2.2. nếu taiKhoan trùng với nhanVien.taiKhoan
   *                      => true => cập nhật lại index = i
   *                      => break //dừng vòng lặp
   * B3. trả về index
   */
  _findIndex(taiKhoan) {
    let index = -1;

    for (let i = 0; i < this.arr.length; i++) {
      const nhanVien = this.arr[i];

      if (taiKhoan === nhanVien.taiKhoan) {
        index = i;
        break;
      }
    }

    return index;
  }

  delete(taiKhoan) {
    const index = this._findIndex(taiKhoan);
    if (index !== -1) {
      this.arr.splice(index, 1);
    }
  }

  getNhanVienByTaiKhoan(taiKhoan) {
    const index = this._findIndex(taiKhoan);
    if (index !== -1) {
      return this.arr[index];
    }
  }

  update(nhanVien) {
    const index = this._findIndex(nhanVien.taiKhoan);
    if (index !== -1) {
      // cập nhật
      this.arr[index] = nhanVien;
    }
  }

  /**
   * Tìm nhân viên theo loại (xuất sắc, giỏi, khá, trung bình)
   * B1. Tạo danh sách sau khi tìm kiếm listSearch = []
   * B2. Duyệt mảng
   *    2.1. lấy nhanVien = this.arr[i]
   *    2.2. nếu nhanVien.loaiNV chứa keyword
   *        => true => 2.3. Thêm nhanVien vô listSearch
   * B3. trả về listSearch
   */
  searchNhanVien(keyword) {
    let listSearch = [];
    for (let i = 0; i < this.arr.length; i++) {
      const nhanVien = this.arr[i];
      if (
        nhanVien.loaiNV.toLowerCase().includes(keyword.trim().toLowerCase())
      ) {
        listSearch.push(nhanVien);
      }
    }
    return listSearch;
  }
}

export default DanhSachNhanVien;

import NhanVien from "./../models/nhanVien.js";
import DanhSachNhanVien from "./../models/danhSachNhanVien.js";
import Validation from "./../models/validation.js";

const validation = new Validation();

const dsnv = new DanhSachNhanVien();

export function getId(id) {
  return document.getElementById(id);
}

/**
 * Lấy thông tin nhân viên từ form
 * @param {boolean} isAdd: true => thêm mới (kiểm tra tài khoản tồn tại)
 *                         false => cập nhật (không kiểm tra tồn tại)
 */
function getInfoNhanVien(isAdd) {
  // Dom tới các thẻ input/select lấy value
  const taiKhoan = getId("tknv").value.trim();
  const hoTen = getId("name").value.trim();
  const email = getId("email").value.trim();
  const matKhau = getId("password").value;
  const ngayLam = getId("datepicker").value.trim();
  const luongCB = getId("luongCB").value.trim();
  const chucVu = getId("chucvu").value;
  const gioLam = getId("gioLam").value.trim();

  let isValid = true;

  // check validation tài khoản: rỗng, 4-6 ký số, tồn tại
  if (isAdd) {
    isValid &=
      validation.checkEmpty(
        taiKhoan,
        "tbTKNV",
        "(*) Vui lòng nhập tài khoản",
      ) &&
      validation.checkTaiKhoan(
        taiKhoan,
        "tbTKNV",
        "(*) Tài khoản phải từ 4 - 6 ký số",
      ) &&
      validation.checkExistTaiKhoan(
        taiKhoan,
        "tbTKNV",
        "(*) Tài khoản đã tồn tại",
        dsnv.arr,
      );
  }
  isValid &=
    validation.checkEmpty(hoTen, "tbTen", "(*) Vui lòng nhập tên nhân viên") &&
    validation.checkCharacterString(
      hoTen,
      "tbTen",
      "(*) Tên nhân viên phải là chữ",
    );
  isValid &=
    validation.checkEmpty(email, "tbEmail", "(*) Vui lòng nhập email") &&
    validation.checkEmail(email, "tbEmail", "(*) Email không đúng định dạng");
  isValid &=
    validation.checkEmpty(matKhau, "tbMatKhau", "(*) Vui lòng nhập mật khẩu") &&
    validation.checkMatKhau(
      matKhau,
      "tbMatKhau",
      "(*) Mật khẩu từ 6-10 ký tự, chứa ít nhất 1 số, 1 chữ in hoa, 1 ký tự đặc biệt",
    );

  isValid &=
    validation.checkEmpty(ngayLam, "tbNgay", "(*) Vui lòng nhập ngày làm") &&
    validation.checkNgayLam(
      ngayLam,
      "tbNgay",
      "(*) Ngày làm phải đúng định dạng mm/dd/yyyy",
    );

  isValid &=
    validation.checkEmpty(
      luongCB,
      "tbLuongCB",
      "(*) Vui lòng nhập lương cơ bản",
    ) &&
    validation.checkRange(
      luongCB,
      "tbLuongCB",
      "(*) Lương cơ bản từ 1 000 000 - 20 000 000",
      1000000,
      20000000,
    );

  isValid &= validation.checkSelect(
    "chucvu",
    "tbChucVu",
    "(*) Vui lòng chọn chức vụ hợp lệ",
  );

  isValid &=
    validation.checkEmpty(gioLam, "tbGiolam", "(*) Vui lòng nhập giờ làm") &&
    validation.checkRange(
      gioLam,
      "tbGiolam",
      "(*) Số giờ làm trong tháng từ 80 - 200 giờ",
      80,
      200,
    );

  if (!isValid) return null;
  const nhanVien = new NhanVien(
    taiKhoan,
    hoTen,
    email,
    matKhau,
    ngayLam,
    luongCB,
    chucVu,
    gioLam,
  );
  nhanVien.tinhTongLuong();
  nhanVien.xepLoai();

  return nhanVien;
}

function renderListNhanVien(data) {
  let content = "";
  for (let i = 0; i < data.length; i++) {
    const nhanVien = data[i];
    content += `
        <tr>
            <td>${nhanVien.taiKhoan}</td>
            <td>${nhanVien.hoTen}</td>
            <td>${nhanVien.email}</td>
            <td>${nhanVien.ngayLam}</td>
            <td>${nhanVien.chucVu}</td>
            <td>${Number(nhanVien.tongLuong).toLocaleString("vi-VN")}</td>
            <td>${nhanVien.loaiNV}</td>
            <td class="nowrap">
                <button
                    data-toggle="modal"
                    data-target="#myModal"
                    onclick="handleEdit('${nhanVien.taiKhoan}')"
                    class="btn btn-info btn-sm">
                    Edit
                </button>

                <button
                    onclick="handleDelete('${nhanVien.taiKhoan}')"
                    class="btn btn-danger btn-sm">
                    Delete
                </button>
            </td>
        </tr>
        `;
  }
  getId("tableDanhSach").innerHTML = content;
}

function getToday() {
  const d = new Date();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  return (
    (month < 10 ? "0" : "") +
    month +
    "/" +
    (day < 10 ? "0" : "") +
    day +
    "/" +
    d.getFullYear()
  );
}

function resetForm() {
  getId("tknv").value = "";
  getId("name").value = "";
  getId("email").value = "";
  getId("password").value = "";
  getId("datepicker").value = getToday();
  getId("luongCB").value = "";
  getId("chucvu").selectedIndex = 0;
  getId("gioLam").value = "";

  const listThongBao = document.getElementsByClassName("sp-thongbao");
  for (let i = 0; i < listThongBao.length; i++) {
    listThongBao[i].innerHTML = "";
    listThongBao[i].style.display = "none";
  }
}

function handleEdit(taiKhoan) {
  resetForm();
  getId("header-title").innerHTML = "Cập nhật nhân viên";
  const nhanVien = dsnv.getNhanVienByTaiKhoan(taiKhoan);
  if (nhanVien) {
    getId("tknv").value = nhanVien.taiKhoan;
    // disabled #tknv => không cho sửa tài khoản
    getId("tknv").disabled = true;
    getId("name").value = nhanVien.hoTen;
    getId("email").value = nhanVien.email;
    getId("password").value = nhanVien.matKhau;
    getId("datepicker").value = nhanVien.ngayLam;
    getId("luongCB").value = nhanVien.luongCB;
    getId("chucvu").value = nhanVien.chucVu;
    getId("gioLam").value = nhanVien.gioLam;
  }

  getId("btnThemNV").style.display = "none";
  getId("btnCapNhat").style.display = "inline-block";
}

window.handleEdit = handleEdit;
/**
 * Thêm nhân viên
 */
getId("btnThem").onclick = function () {
  resetForm();
  getId("header-title").innerHTML = "Thêm nhân viên";
  getId("tknv").disabled = false;
  getId("btnCapNhat").style.display = "none";
  getId("btnThemNV").style.display = "inline-block";
};

/**
 * Add Nhân viên
 */
getId("btnThemNV").onclick = function () {
  const nhanVien = getInfoNhanVien(true);
  if (!nhanVien) return;
  dsnv.add(nhanVien);
  renderListNhanVien(dsnv.arr);
  setLocalStorage();
  getId("btnDong").click();
};

/**
 * Cập nhật nhân viên
 */
getId("btnCapNhat").onclick = function () {
  const nhanVien = getInfoNhanVien(false);
  if (!nhanVien) return;
  dsnv.update(nhanVien);
  renderListNhanVien(dsnv.arr);
  setLocalStorage();
  getId("btnDong").click();
};

/**
 * Xóa nhân viên
 */
function handleDelete(taiKhoan) {
  dsnv.delete(taiKhoan);
  renderListNhanVien(dsnv.arr);
  setLocalStorage();
}
window.handleDelete = handleDelete;

/**
 * Lưu danh sách nhân viên
 */
function setLocalStorage() {
  const dataString = JSON.stringify(dsnv.arr);
  localStorage.setItem("LIST_NHAN_VIEN", dataString);
}

/**
 * Lấy dữ liệu đã lưu
 */
function getLocalStorage() {
  const dataString = localStorage.getItem("LIST_NHAN_VIEN");
  dsnv.arr = JSON.parse(dataString) || [];
  renderListNhanVien(dsnv.arr);
}
getLocalStorage();

/**
 * Tìm nhân viên theo loại
 */
function handleSearch() {
  const keyword = getId("searchName").value;
  const listSearch = dsnv.searchNhanVien(keyword);
  renderListNhanVien(listSearch);
}

getId("searchName").addEventListener("keyup", handleSearch);
getId("btnTimNV").addEventListener("click", handleSearch);

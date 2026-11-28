import { getId } from "./../controllers/main.js";

class Validation {
  /**
   * Hiển thị câu thông báo lỗi
   */
  _showError(divId, mess) {
    getId(divId).innerHTML = mess;
    getId(divId).style.display = "block";
    return false;
  }

  _hideError(divId) {
    getId(divId).innerHTML = "";
    getId(divId).style.display = "none";
    return true;
  }

  checkEmpty(value, divId, mess) {
    if (value.trim() === "") {
      return this._showError(divId, mess);
    }
    return this._hideError(divId);
  }
  checkTaiKhoan(value, divId, mess) {
    const pattern = /^\d{4,6}$/;
    if (pattern.test(value)) {
      return this._hideError(divId);
    }
    return this._showError(divId, mess);
  }
  checkCharacterString(value, divId, mess) {
    const letter =
      "^[a-zA-Z_ÀÁÂÃÈÉÊẾÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶ" +
      "ẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểếỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợ" +
      "ụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\\s]+$";
    if (value.match(letter)) {
      return this._hideError(divId);
    }
    return this._showError(divId, mess);
  }
  checkEmail(value, divId, mess) {
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (pattern.test(value)) {
      return this._hideError(divId);
    }
    return this._showError(divId, mess);
  }
  checkMatKhau(value, divId, mess) {
    const pattern = /^(?=.*\d)(?=.*[A-Z])(?=.*[^a-zA-Z0-9\s]).{6,10}$/;
    if (pattern.test(value)) {
      return this._hideError(divId);
    }
    return this._showError(divId, mess);
  }
  checkNgayLam(value, divId, mess) {
    const pattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;
    if (!pattern.test(value)) {
      return this._showError(divId, mess);
    }

    const parts = value.split("/");
    const month = Number(parts[0]);
    const day = Number(parts[1]);
    const year = Number(parts[2]);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    ) {
      return this._hideError(divId);
    }
    return this._showError(divId, mess);
  }
  checkRange(value, divId, mess, min, max) {
    const pattern = /^\d+(\.\d+)?$/;
    const number = Number(value);
    if (pattern.test(value) && number >= min && number <= max) {
      return this._hideError(divId);
    }
    return this._showError(divId, mess);
  }
  checkSelect(idSelect, divId, mess) {
    if (getId(idSelect).selectedIndex !== 0) {
      return this._hideError(divId);
    }
    return this._showError(divId, mess);
  }
  checkExistTaiKhoan(value, divId, mess, data) {
    let exist = false;
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      if (item.taiKhoan === value) {
        exist = true;
        break;
      }
    }
    if (exist) {
      return this._showError(divId, mess);
    }

    return this._hideError(divId);
  }
}

export default Validation;

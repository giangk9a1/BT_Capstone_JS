export default class Validation {
  showError(divId, mess) {
    const el = document.getElementById(divId);
    if (el) {
      el.innerHTML = mess;
      el.style.display = "block";
    }
  }

  hideError(divId) {
    const el = document.getElementById(divId);
    if (el) {
      el.innerHTML = "";
      el.style.display = "none";
    }
  }

  checkEmpty(value, divId, mess) {
    if (value === "" || (typeof value === "string" && !value.trim())) {
      this.showError(divId, mess);
      return false;
    }
    this.hideError(divId);
    return true;
  }

  checkNumber(value, divId, mess) {
    const num = Number(value);
    // Giá VND yêu cầu là số nguyên dương (>= 1)
    if (isNaN(num) || num < 1 || !Number.isInteger(num)) {
      this.showError(divId, mess);
      return false;
    }
    this.hideError(divId);
    return true;
  }

  checkSelectOption(idSelect, divId, mess) {
    const el = document.getElementById(idSelect);
    if (!el || el.selectedIndex === 0 || !el.value) {
      this.showError(divId, mess);
      return false;
    }
    this.hideError(divId);
    return true;
  }
}

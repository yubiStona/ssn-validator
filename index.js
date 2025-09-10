const validateSSN = (ssn) => {
  if (typeof ssn !== "string") {
    return false;
  }

  // 2. Check the basic format with hyphens using a simple regex
  if (!/^\d{3}-\d{2}-\d{4}$/.test(ssn)) {
    return false;
  }

  // Split the string into parts
  const parts = ssn.split("-");
  const areaNumber = parts[0]; // First 3 digits
  const groupNumber = parts[1]; // Middle 2 digits
  const serialNumber = parts[2]; // Last 4 digits

  // 3. Validate the Area Number (First Part)
  const areaNum = parseInt(areaNumber, 10);
  if (
    areaNum === 0 || // 000
    areaNum === 666 || // 666
    (areaNum >= 900 && areaNum <= 999)
  ) {
    // 900-999
    return false;
  }

  // 4. Validate the Group Number (Second Part)
  const groupNum = parseInt(groupNumber, 10);
  if (groupNum < 1 || groupNum > 99) {
    return false;
  }

  // 5. Validate the Serial Number (Third Part)
  const serialNum = parseInt(serialNumber, 10);
  if (serialNum < 1 || serialNum > 9999) {
    return false;
  }

  return true;
};

module.exports= {validateSSN}
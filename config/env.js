function validateEnv() {
  const { JWT_SECRET, JWT_EXPIRES_IN } = process.env;

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
  }

  if (!/^[a-f0-9]{128}$/.test(JWT_SECRET)) {
    throw new Error("JWT_SECRET must be a 128-character hexadecimal string");
  }

  if (!JWT_EXPIRES_IN) {
    throw new Error("JWT_EXPIRES_IN is required");
  }

  if (!/^[1-9]\d*[smhd]$/.test(JWT_EXPIRES_IN)) {
    throw new Error("JWT_EXPIRES_IN has an invalid format");
  }

  console.log("Estanovo JWT configuration validated successfully");
}

module.exports = validateEnv;

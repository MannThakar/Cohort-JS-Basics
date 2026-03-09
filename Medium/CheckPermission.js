const roles = { admin: ["read", "write"], user: ["read"], staff: ["write"] };
const checkRole = "admin";
const action = "write";

const hasPermission = roles[checkRole]?.includes(action);
console.log("✌️hasPermission --->", hasPermission);

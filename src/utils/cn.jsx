// src/utils/cn.jsx
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
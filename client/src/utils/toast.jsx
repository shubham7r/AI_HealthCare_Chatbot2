import Toastify from "toastify-js";

/**
 * showToast(text, options)
 * options: { duration, close, gravity, position, style, onClick, stopOnFocus }
 */
export function showToast(text, options = {}) {
  const opts = {
    duration: 3000,
    close: true,
    gravity: "top",
    position: "right",
    stopOnFocus: true,
    style: { background: "linear-gradient(to right, #00b09b, #96c93d)" },
    ...options,
  };

  Toastify({
    text,
    duration: opts.duration,
    close: opts.close,
    gravity: opts.gravity,
    position: opts.position,
    style: opts.style,
    onClick: opts.onClick,
    stopOnFocus: opts.stopOnFocus,
  }).showToast();
}

export default showToast;

const video = document.querySelector(".hero-video");
// Keep the video still for people who turn off animations
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.removeAttribute("autoplay");
  video.pause();
}

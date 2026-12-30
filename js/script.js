$(function () {
  $("#year").text(new Date().getFullYear());
  const current = location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === current) $(this).addClass("active").attr("aria-current", "page");
  });
  $(".menu-toggle").on("click", function () {
    const open = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", String(open));
  });
  $('a[href^="#"]').on("click", function (event) {
    const target = $(this.getAttribute("href"));
    if (target.length) { event.preventDefault(); $("html, body").animate({scrollTop: target.offset().top - 80}, 400); }
  });
  $("#printResume").on("click", function () { window.print(); });
});

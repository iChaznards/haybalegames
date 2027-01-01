// The "Games" drop-down in the top bar: closes after a choice, a click elsewhere or Escape.
{
  const menu = document.querySelector(".top .games");
  document.addEventListener("click", e => { if (menu.open && !e.target.closest(".games summary")) menu.open = false; });
  menu.addEventListener("focusout", e => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false; });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });
}

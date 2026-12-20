/* 《街角茶饮铺》茶底 / 配料 专属水墨小画 + 杯中配料绘制（v2.13）
   - IC.baseIcon(id) / IC.topIcon(id)：24×24 内联 SVG，用于 chips 与列表
   - IC.cupTops[topId]()：返回杯内（viewBox 64×84）的配料图形片段
   - IC.ui = { shaker, lid, straw, clear }：制作台小图标 */
(function () {
  /* ================= 茶底（11） ================= */
  var BASE_ART = {
    b_green: '<path class="k" fill="#B7CE8F" d="M11.5 5c3.4 2 5.2 4.8 5.2 8.2 0 3-2.2 5.4-5.2 5.8-3-.4-5.2-2.8-5.2-5.8 0-3.4 1.8-6.2 5.2-8.2Z"/><path class="k" d="M11.5 7.6v10"/><path class="k" fill="#9CB974" d="M16.5 11.5c2 .3 3.4 1.6 4 3.6-2 .3-3.6-.6-4.4-2.4Z"/>',
    b_black: '<path class="k" fill="#A9612F" d="M11 6c3.4 2 5.2 4.6 5.2 7.9 0 2.9-2.2 5.2-5.2 5.6-3-.4-5.2-2.7-5.2-5.6C5.8 10.6 7.6 8 11 6Z"/><path class="k" d="M11 8.6v9.4"/><path class="k" d="M15.4 4.2c1.6-.2 2.6.8 2.4 2.4M17.8 4.2c1.4.8 1.8 2 1.2 3.4" opacity=".8"/>',
    b_oolong: '<path class="k" fill="#C99A3C" d="M10.6 6.5c3.2 1.8 4.8 4.3 4.8 7.2 0 2.7-2 4.8-4.8 5.2-2.8-.4-4.8-2.5-4.8-5.2 0-2.9 1.6-5.4 4.8-7.2Z"/><path class="k" d="M10.6 8.8v8.8"/><circle class="k" fill="#E6C26A" cx="17.4" cy="14.6" r="3"/><path class="k" d="M16 14.6a1.4 1.4 0 0 1 2.6-.6"/>',
    b_jasmine: '<path class="k" fill="#D6DFA6" d="M10.5 7.5c3 1.8 4.6 4 4.6 6.8 0 2.6-1.9 4.5-4.6 4.9-2.7-.4-4.6-2.3-4.6-4.9 0-2.8 1.6-5 4.6-6.8Z"/><path class="k" d="M10.5 9.6v8.2"/><circle cx="17.2" cy="7.6" r="1.7" fill="#FFFDF4" stroke="#A9A57E" stroke-width="1.3"/><circle cx="19.8" cy="9.6" r="1.7" fill="#FFFDF4" stroke="#A9A57E" stroke-width="1.3"/><circle cx="18.8" cy="12.4" r="1.7" fill="#FFFDF4" stroke="#A9A57E" stroke-width="1.3"/><circle cx="15.8" cy="11.6" r="1.7" fill="#FFFDF4" stroke="#A9A57E" stroke-width="1.3"/><circle cx="18" cy="9.9" r="1.2" fill="#ECC86A"/>',
    b_puer: '<circle class="k" fill="#7A4A2A" cx="12" cy="12" r="7.6"/><circle class="k" cx="12" cy="12" r="4.6" opacity=".6"/><rect class="k" x="10.2" y="10.2" width="3.6" height="3.6" rx=".6" opacity=".8"/><path class="k" d="M6.6 8.2c1.4-1.8 3.4-2.8 5.4-3" opacity=".5"/>',
    b_white: '<path class="k" fill="#F6F1E0" d="M11 5.8c3.4 2 5.2 4.6 5.2 7.9 0 2.9-2.2 5.2-5.2 5.6-3-.4-5.2-2.7-5.2-5.6 0-3.3 1.8-5.9 5.2-7.9Z"/><path class="k" d="M11 8.4v9.2"/><path class="k" fill="#FFFFFF" d="M15.8 9c1.2 1.2 1.4 2.8.6 4.4-1.2-1.2-1.4-2.8-.6-4.4Z"/>',
    b_osmanthus: '<path class="k" fill="#D9A94E" d="M10.5 6.8c3.2 1.8 4.8 4.3 4.8 7.3 0 2.7-2 4.8-4.8 5.2-2.8-.4-4.8-2.5-4.8-5.2 0-3 1.6-5.5 4.8-7.3Z"/><path class="k" d="M10.5 9.2v9"/><circle cx="16.6" cy="7.6" r="1.3" fill="#FBE38E" stroke="#B98F36" stroke-width="1"/><circle cx="19.4" cy="10.2" r="1.3" fill="#FBE38E" stroke="#B98F36" stroke-width="1"/><circle cx="16.8" cy="12.8" r="1.3" fill="#FBE38E" stroke="#B98F36" stroke-width="1"/>',
    b_peach: '<path class="k" fill="#F0A58F" d="M12 19.5c-3.2-1.6-5.6-4.6-5.6-8 0-2.8 2-5 4.8-5 .8 0 1.4.5 2 1.2.6-.7 1.2-1.2 2-1.2 2.8 0 4.8 2.2 4.8 5 0 3.4-2.4 6.4-5.6 8Z" transform="translate(-1.2 .4) scale(1.02)"/><path class="k" d="M11 7.6c-.2 2 .4 4.6.9 6.8" opacity=".5"/><path class="k" fill="#9CB974" d="M14.6 5.2c1.8-1.4 3.6-1.4 5.4-.2-1.6 1.8-3.4 2-5.4 1.2Z"/>',
    b_coldbrew: '<path class="k" fill="#C08A4E" d="M7.5 8.5h9L15.4 20H8.6Z"/><path class="k" d="M7 8.5h10"/><rect class="k" fill="#FFFFFF" fill-opacity=".65" x="9.2" y="4.4" width="4" height="4" rx=".8" transform="rotate(-10 11 6)"/><rect class="k" fill="#FFFFFF" fill-opacity=".65" x="13.2" y="5.2" width="3.4" height="3.4" rx=".8" transform="rotate(8 15 7)"/><path class="k" d="M17.6 6.8c1.4 1.6 1.8 3.2 1.2 4.8" opacity=".65"/>',
    b_matcha: '<g transform="translate(0 2)"><path class="k" fill="#FFF9EC" d="M4.5 12h15c-.4 4.2-3.4 6.8-7.5 6.8S4.9 16.2 4.5 12Z"/><path fill="#8FAE62" stroke="#54703A" stroke-width="1.5" d="M7.5 12c.6-3.4 2.4-5.2 4.5-5.2s3.9 1.8 4.5 5.2Z"/><path class="k" d="M9 16.4h6"/><path class="k" d="M10.4 4.6c-1-1.3.7-2 0-3.4M13.6 4.6c-1-1.3.7-2 0-3.4" opacity=".8"/></g>',
    b_roast: '<path class="k" fill="#8A5A32" d="M10.8 6.2c3.3 1.9 5 4.4 5 7.5 0 2.8-2.1 5-5 5.4-2.9-.4-5-2.6-5-5.4 0-3.1 1.7-5.6 5-7.5Z"/><path class="k" d="M10.8 8.8v9"/><path fill="#E8A855" stroke="#9C6423" stroke-width="1.2" d="M16.6 12.2c.6 1.4 1.8 2.2 1.8 3.8a1.9 1.9 0 0 1-3.8 0c0-1 .7-1.8 2-3.8Z"/>'
  };

  /* ================= 配料（19） ================= */
  var TOP_ART = {
    t_pearl: '<circle cx="8" cy="9" r="3.5" fill="#3A2A20"/><circle cx="15.4" cy="8" r="3.3" fill="#3A2A20"/><circle cx="12" cy="14.6" r="3.6" fill="#3A2A20"/><circle cx="18.6" cy="14.8" r="3" fill="#3A2A20"/><circle cx="6.2" cy="15.6" r="2.8" fill="#3A2A20"/><circle cx="6.9" cy="7.9" r="1" fill="#fff" opacity=".55"/><circle cx="14.2" cy="6.9" r="1" fill="#fff" opacity=".55"/><circle cx="10.8" cy="13.3" r="1" fill="#fff" opacity=".55"/>',
    t_coconut: '<g stroke="#B49F76" stroke-width="1.4"><rect x="4.5" y="5" width="7" height="7" rx="1.8" fill="#F7F0DC" transform="rotate(-8 8 8.5)"/><rect x="12.4" y="4.2" width="7" height="7" rx="1.8" fill="#FBF5E6" transform="rotate(9 16 7.7)"/><rect x="8" y="12.4" width="7" height="7" rx="1.8" fill="#F4ECDA" transform="rotate(6 11.5 16)"/><rect x="15" y="12.8" width="6" height="6" rx="1.6" fill="#FBF5E6" transform="rotate(-12 18 16)"/></g>',
    t_sago: '<g fill="#F6EFE1" stroke="#C6BBA4" stroke-width="1.2"><circle cx="7" cy="8" r="2"/><circle cx="12" cy="6.4" r="1.8"/><circle cx="16.8" cy="8.4" r="2"/><circle cx="5.8" cy="13.4" r="1.8"/><circle cx="10.4" cy="11.6" r="1.7"/><circle cx="15" cy="13" r="1.9"/><circle cx="19" cy="13.4" r="1.6"/><circle cx="8.4" cy="17.8" r="1.9"/><circle cx="13.4" cy="17.4" r="2"/><circle cx="17.8" cy="18.2" r="1.7"/></g>',
    t_grass: '<g stroke="#151312" stroke-width="1.4"><rect x="4.6" y="5.4" width="7.4" height="7.4" rx="1.8" fill="#33302F" transform="rotate(-10 8 9)"/><rect x="12.4" y="6" width="7.4" height="7.4" rx="1.8" fill="#2B2928" transform="rotate(12 16 9.7)"/><rect x="7.4" y="12.6" width="7.6" height="7.6" rx="1.8" fill="#33302F" transform="rotate(6 11 16.4)"/></g><path d="M6.6 7.4 8 8.8M14.6 8l1.4 1.2" stroke="#fff" stroke-width="1.2" opacity=".35" stroke-linecap="round"/>',
    t_redbean: '<g fill="#8E3B33" stroke="#5B211B" stroke-width="1.3"><ellipse cx="8" cy="8" rx="3.8" ry="2.4" transform="rotate(-25 8 8)"/><ellipse cx="16.4" cy="7.2" rx="3.8" ry="2.4" transform="rotate(22 16.4 7.2)"/><ellipse cx="11.6" cy="14" rx="3.9" ry="2.5" transform="rotate(18 11.6 14)"/><ellipse cx="18" cy="15.4" rx="3.4" ry="2.3" transform="rotate(-32 18 15.4)"/><ellipse cx="6.6" cy="16.4" rx="3.2" ry="2.2" transform="rotate(-12 6.6 16.4)"/></g><path d="M6.6 6.8q1.2-.6 2.2-.2M14.4 6.4q1.2-.6 2.2-.2" stroke="#fff" stroke-width="1" opacity=".45" fill="none" stroke-linecap="round"/>',
    t_oat: '<g fill="#E5D0A8" stroke="#A88B5C" stroke-width="1.3"><ellipse cx="8" cy="8" rx="4.2" ry="2.1" transform="rotate(-28 8 8)"/><ellipse cx="16" cy="6.8" rx="4.2" ry="2.1" transform="rotate(24 16 6.8)"/><ellipse cx="12" cy="13.6" rx="4.3" ry="2.2" transform="rotate(10 12 13.6)"/><ellipse cx="18" cy="15.8" rx="3.6" ry="2" transform="rotate(-18 18 15.8)"/><ellipse cx="6.4" cy="16.2" rx="3.6" ry="2" transform="rotate(30 6.4 16.2)"/></g><path d="M6 8.4l3.4-.6M14.2 7.2l3.2.8M10.2 14l3.2-.4" stroke="#A88B5C" stroke-width=".9" fill="none" opacity=".8"/>',
    t_konjac: '<g fill="#FBF7EC" stroke="#B9AE96" stroke-width="1.3"><circle cx="8" cy="8.4" r="3.6"/><circle cx="16.4" cy="7.6" r="3.2"/><circle cx="12.4" cy="14.6" r="3.6"/><circle cx="18.8" cy="15.6" r="2.8"/><circle cx="6" cy="16" r="2.6"/></g><path d="M6 7.4a2.6 2.6 0 0 1 3-.8M10.4 13.4a2.6 2.6 0 0 1 3-.8M14.8 6.6a2.2 2.2 0 0 1 2.6-.6" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M19.4 3.6l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6Z" fill="#C9A94E" opacity=".9"/>',
    t_aloe: '<g fill="#C8E5C0" stroke="#7FA872" stroke-width="1.4"><rect x="4.4" y="5.6" width="7.2" height="7.2" rx="2.2" transform="rotate(-8 8 9.2)"/><rect x="12.4" y="5" width="7" height="7" rx="2.2" fill="#D6EED0" transform="rotate(10 16 8.5)"/><rect x="8" y="12.4" width="7.4" height="7.4" rx="2.2" fill="#D6EED0" transform="rotate(5 11.7 16)"/></g><path d="M6.2 7.6 8 9.8M14.2 6.8l1.8 1.6M10 14.4l1.6 1.8" stroke="#fff" stroke-width="1.1" opacity=".7" stroke-linecap="round"/>',
    t_taro: '<g fill="#C7A1DA" stroke="#8B6AA0" stroke-width="1.5"><circle cx="8" cy="8.6" r="3.9"/><circle cx="16.4" cy="7.8" r="3.4"/><circle cx="12.4" cy="15" r="3.9"/><circle cx="19" cy="15.6" r="2.8"/></g><circle cx="6.6" cy="7.2" r="1.1" fill="#fff" opacity=".5"/><circle cx="11" cy="13.6" r="1.1" fill="#fff" opacity=".5"/><circle cx="15.2" cy="6.8" r=".9" fill="#fff" opacity=".5"/>',
    t_pudding: '<g transform="translate(0 -3.5)"><path class="k" fill="#F6CF6A" d="M5.4 13.2c0-1 .6-1.8 1.8-1.8h9.6c1.2 0 1.8.8 1.8 1.8l1 4.6c.2 1.2-.6 1.8-1.8 1.8H6.2c-1.2 0-2-.6-1.8-1.8Z"/><path fill="#B57A35" stroke="#7E511E" stroke-width="1.4" d="M5.6 13.2c0-1 .6-1.8 1.8-1.8h9.2c1.2 0 1.8.8 1.8 1.8 0 .9-.7 1.1-1.8 1.1H7.4c-1.1 0-1.8-.2-1.8-1.1Z"/><path d="M8.4 15.6c1.6 1.2 5.6 1.4 7.4 0" stroke="#fff" stroke-width="1.2" fill="none" opacity=".55" stroke-linecap="round"/></g>',
    t_jelly: '<g fill="#ECC062" stroke="#9A7726" stroke-width="1.4"><rect x="4.4" y="5.8" width="7" height="7" rx="1.8" transform="rotate(-6 8 9.3)"/><rect x="12.6" y="5.6" width="7" height="7" rx="1.8" fill="#F2D07E" transform="rotate(8 16 9)"/><rect x="8.2" y="12.8" width="7.2" height="7.2" rx="1.8" fill="#F2D07E" transform="rotate(4 11.8 16.4)"/></g><g fill="#FFF3C4"><circle cx="8" cy="8.6" r=".9"/><circle cx="10.4" cy="10" r=".8"/><circle cx="16" cy="8.2" r=".9"/><circle cx="11.6" cy="15.6" r=".9"/><circle cx="14" cy="17.4" r=".8"/></g>',
    t_mochi: '<path class="k" fill="#FBF5EA" d="M4.6 12.4c0-2.8 3-5 7.4-5s7.4 2.2 7.4 5c0 1.2-.8 1.6-1.4 2.2.6 1.8-1.6 3.8-6 3.8s-6.6-2-6-3.8c-.6-.6-1.4-1-1.4-2.2Z"/><path d="M8.4 12.6c1.2.8 2.2.8 3.4 0s2.2-.8 3.4 0" stroke="#C9B99C" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="7.6" cy="11" r=".8" fill="#fff"/><path d="M20 6.4c.4 1.2-.6 1.8-1.6 1.4.2-1 .6-1.4 1.6-1.4Z" fill="#F1E7D2" stroke="#C9B99C" stroke-width="1"/>',
    t_milkfoam: '<g transform="translate(0 3.3)"><path class="k" fill="#FFF7E6" d="M4.6 13.6c0-2.2 1.8-3.6 3.8-3.2.6-2.4 3.2-3.8 5.4-2.8 1.8-1.4 4.6-.6 5 1.8 1.2.2 2 1.4 2 2.8 0 1.4-1 2.2-2.2 2.2H6.6c-1.2 0-2-.8-2-1.6Z"/><path d="M10 9.6c1.2-1 2.6-1 3.6 0M7.6 11.6c1-.6 2-.6 2.8 0" stroke="#D6C7A6" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="17" cy="4.4" r="1.4" fill="#FFF7E6" stroke="#D6C7A6" stroke-width="1"/><circle cx="19.6" cy="6.4" r="1" fill="#FFF7E6" stroke="#D6C7A6" stroke-width="1"/></g>',
    t_freshmilk: '<path class="k" fill="#FFFDF8" d="M9.4 8.4V4.6h5.2v3.8l2 2.6V19c0 .8-.6 1.4-1.4 1.4h-6.4c-.8 0-1.4-.6-1.4-1.4v-8Z"/><path class="k" d="M9.4 8.4h5.2M6 13h12"/><path fill="#F1E9D8" d="M7.6 13.4h9v4.6c0 .6-.4 1-1 1H8.6c-.6 0-1-.4-1-1Z"/><path d="M9.4 16.4c1.4.8 3.4.8 5 0" stroke="#C9BCA4" stroke-width="1.1" fill="none"/>',
    t_cheese: '<g transform="translate(0 2)"><path class="k" fill="#F5DD93" d="M4.6 13.8c0-2.2 1.8-3.6 3.8-3.2.6-2.4 3.2-3.8 5.4-2.8 1.8-1.4 4.6-.6 5 1.8 1.2.2 2 1.4 2 2.8 0 1.4-1 2.2-2.2 2.2H6.6c-1.2 0-2-.8-2-1.6Z"/><g fill="#E0A64E"><circle cx="9" cy="11.4" r=".8"/><circle cx="13.4" cy="9.4" r=".8"/><circle cx="16.6" cy="11.8" r=".8"/></g><path d="M8 5.3 16.6 9.6l-3.2 2.6Z" fill="#F8E7AE" stroke="#A8852B" stroke-width="1.2"/><circle cx="13.8" cy="9.9" r=".8" fill="none" stroke="#A8852B" stroke-width="1"/></g>',
    t_sakura: '<g transform="translate(0 2)"><rect class="k" fill="#F5C6D0" x="4.6" y="8" width="7.4" height="7.4" rx="1.8" transform="rotate(-8 8.3 11.7)"/><rect class="k" fill="#F8D3DB" x="12.4" y="9" width="7" height="7" rx="1.8" transform="rotate(8 15.9 12.5)"/><g fill="#FBE3E8" stroke="#C68696" stroke-width="1.2"><circle cx="8.4" cy="5.4" r="1.9"/><circle cx="11.2" cy="5.4" r="1.9"/><circle cx="12.6" cy="7.8" r="1.9"/><circle cx="9.8" cy="9.4" r="1.9"/><circle cx="7" cy="7.8" r="1.9"/></g><circle cx="9.8" cy="7.4" r="1.3" fill="#ECC86A"/></g>',
    t_berry: '<g stroke="#7E1F32" stroke-width="1.2"><circle cx="8.4" cy="8.6" r="4" fill="#B5304A"/><circle cx="16" cy="9.4" r="3.8" fill="#A82A43"/><circle cx="11.8" cy="15.4" r="4" fill="#B5304A"/></g><g fill="#D4607A" opacity=".75"><circle cx="6.8" cy="7.2" r=".8"/><circle cx="9.6" cy="6.6" r=".7"/><circle cx="14.6" cy="8" r=".8"/><circle cx="17.4" cy="8.4" r=".6"/><circle cx="10.2" cy="14" r=".8"/><circle cx="13" cy="13.6" r=".7"/></g><path d="M15 4.6c1.6-1.2 3-1.4 4.6-.8-1 1.8-2.6 2.4-4.4 1.8Z" fill="#8FB56A" stroke="#4E6B3C" stroke-width="1.1"/>',
    t_chestnut: '<path class="k" fill="#A9743F" d="M12 4.6c3.8 1.2 6.4 4.2 6.4 8 0 3.4-2.8 6-6.4 6.4-3.6-.4-6.4-3-6.4-6.4 0-3.8 2.6-6.8 6.4-8Z"/><path fill="#E7C79B" d="M8.2 14.6c1.2 2.6 6.4 2.8 7.8.2-.6 2.6-2.6 4-4 4.2-1.8-.2-3.2-1.8-3.8-4.4Z"/><path d="M8.8 9.4c1.2-1.4 2.6-2 4.2-2.2" stroke="#E7C79B" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>',
    t_pear: '<path class="k" fill="#EBD9A8" d="M12 3.4c2 0 3.4 1.6 3.4 3.6 0 1.4-.6 2.3-.2 3.3 1.8 1.8 2.8 3.6 2.8 5.6 0 2.6-2.6 4.4-6 4.4s-6-1.8-6-4.4c0-2 1-3.8 2.8-5.6.4-1-.2-1.9-.2-3.3 0-2 1.4-3.6 3.4-3.6Z"/><path class="k" d="M12 4.4c.2-.8.8-1.4 1.6-1.6"/><path d="M9.8 15c1.4 1 3 .9 4.4 0M16 4.6c-.8-1.4.6-2.2 0-3.6" stroke="#9C8348" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".7"/>'
  };

  IC.baseIcon = function (id, extra) {
    var a = BASE_ART[id]; if (!a) return '';
    return '<span class="em-ic ig' + (extra ? ' ' + extra : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + a + '</svg></span>';
  };
  IC.topIcon = function (id, extra) {
    var a = TOP_ART[id]; if (!a) return '';
    return '<span class="em-ic ig' + (extra ? ' ' + extra : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + a + '</svg></span>';
  };

  /* ================= 杯内配料（viewBox 64×84） ================= */
  function rot(x, y, w, h, r, rx, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1" transform="rotate(' + rx + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')"/>';
  }
  function circ(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1) + '"' : '') + '/>';
  }
  IC.cupTops = {
    t_pearl: function () {
      var pts = [[22, 66, 3.6], [30, 71, 3.4], [38, 65, 3.6], [44, 70, 3.1], [32, 60, 2.7], [26, 57, 2.3], [40, 57.5, 2.2]];
      return pts.map(function (p) { return circ(p[0], p[1], p[2], '#3A2A20', '#20140D', 0.8) + circ(p[0] - p[2] * .3, p[1] - p[2] * .35, p[2] * .27, 'rgba(255,255,255,.55)'); }).join('');
    },
    t_coconut: function () {
      return [[22, 65, -14], [30, 70, 10], [38, 64, 6], [44, 69, -10], [33, 58, -4], [27, 57, 16]].map(function (p) { return rot(p[0] - 3.2, p[1] - 3.2, 6.4, 6.4, 1.6, p[2], '#F7F0DC', '#B9A67E'); }).join('');
    },
    t_sago: function () {
      var pts = [[21, 68], [25, 72], [29, 67], [33, 71], [37, 66], [41, 70], [45, 67], [27, 61], [31, 57], [35, 61], [23, 63], [39, 60], [43, 63], [30, 76], [38, 74], [24, 74]];
      return pts.map(function (p, i) { return circ(p[0], p[1], 1.9 + (i % 3) * .25, '#F7F0E2', '#C6BBA4', 0.9); }).join('');
    },
    t_grass: function () {
      return [[21, 65, -12], [29, 70, 8], [37, 64, 14], [44, 69, -6], [33, 58, 3]].map(function (p) { return rot(p[0] - 3.6, p[1] - 3.6, 7.2, 7.2, 1.6, p[2], '#33302F', '#131110'); }).join('') + '<path d="M21 64 l2 2 M37 63 l2 2" stroke="rgba(255,255,255,.3)" stroke-width="1.3" stroke-linecap="round"/>';
    },
    t_redbean: function () {
      return [[22, 66, -20], [29, 70, 15], [36, 64, 22], [43, 69, -25], [32, 58, 8], [40, 58, -10]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.6" ry="2.3" fill="#8E3B33" stroke="#5B211B" stroke-width="1" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"/><path d="M' + (p[0] - 2) + ' ' + (p[1] - .8) + ' q2 -1 3.6 -.3" stroke="rgba(255,255,255,.4)" stroke-width=".9" fill="none" stroke-linecap="round"/>'; }).join('');
    },
    t_oat: function () {
      return [[23, 66, -25], [31, 70, 20], [39, 64, 12], [44, 69, -18], [33, 58, 0], [26, 58, 28]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4" ry="2" fill="#E5D0A8" stroke="#A88B5C" stroke-width="1" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"/><line x1="' + (p[0] - 2.6) + '" y1="' + p[1] + '" x2="' + (p[0] + 2.6) + '" y2="' + p[1] + '" stroke="#A88B5C" stroke-width=".8" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"/>'; }).join('');
    },
    t_konjac: function () {
      var pts = [[23, 66, 3.5], [31, 70, 3.3], [39, 64, 3.5], [44, 69, 3], [33, 58, 2.8], [25, 58, 2.4]];
      return pts.map(function (p) { return circ(p[0], p[1], p[2], '#FCF8EE', '#BDB39E', 1.1) + '<path d="M' + (p[0] - p[2] * .85) + ' ' + (p[1] - p[2] * .35) + ' a' + p[2] + ' ' + p[2] + ' 0 0 1 ' + (p[2] * .9) + ' -' + (p[2] * .55) + '" stroke="rgba(255,255,255,.9)" stroke-width="1.1" fill="none" stroke-linecap="round"/>'; }).join('');
    },
    t_aloe: function () {
      return [[21, 65, -10], [29, 70, 8], [37, 64, 4], [43, 69, -14], [32, 58, 12]].map(function (p) { return rot(p[0] - 3.4, p[1] - 3.4, 6.8, 6.8, 2, p[2], '#CFE9C7', '#7FA872') + '<path d="M' + (p[0] - 1.6) + ' ' + (p[1] - 1.8) + ' l2 1.6" stroke="rgba(255,255,255,.85)" stroke-width="1" stroke-linecap="round"/>'; }).join('');
    },
    t_taro: function () {
      var pts = [[23, 66, 3.8], [31, 71, 3.7], [39, 65, 3.8], [44, 70, 3.1], [33, 58.5, 3]];
      return pts.map(function (p) { return circ(p[0], p[1], p[2], '#C7A1DA', '#8B6AA0', 1.1) + circ(p[0] - p[2] * .32, p[1] - p[2] * .38, p[2] * .28, 'rgba(255,255,255,.5)'); }).join('');
    },
    t_pudding: function () {
      return '<path d="M20 63 L44 63 L46.6 72 Q47 75 43.5 75 L20.5 75 Q17 75 17.4 72 Z" fill="#F6CF6A" stroke="#B58A22" stroke-width="1.2"/>' +
        '<path d="M20 63 L44 63 L45 67 L19 67 Z" fill="#B57A35" stroke="#7E511E" stroke-width="1.1"/>' +
        '<path d="M23 69 q4 2.4 9 0" stroke="rgba(255,255,255,.6)" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
    },
    t_jelly: function () {
      return [[21, 65, -8], [29, 70, 6], [37, 64, 10], [43, 69, -6], [32, 58, 0]].map(function (p) { return rot(p[0] - 3.3, p[1] - 3.3, 6.6, 6.6, 1.7, p[2], '#ECC062', '#9A7726') + '<circle cx="' + (p[0] + 1.2) + '" cy="' + (p[1] - 1) + '" r=".9" fill="#FFF3C4"/>'; }).join('');
    },
    t_mochi: function () {
      return '<ellipse cx="24" cy="68" rx="4.4" ry="3.5" fill="#FBF5EA" stroke="#C9BCA2" stroke-width="1.1"/><ellipse cx="32" cy="72" rx="4.2" ry="3.3" fill="#FBF5EA" stroke="#C9BCA2" stroke-width="1.1"/><ellipse cx="40" cy="66" rx="4.3" ry="3.4" fill="#FBF5EA" stroke="#C9BCA2" stroke-width="1.1"/><path d="M22 68 q2 1.4 4 0 M30 72 q2 1.3 4 0" stroke="#D6C9AF" stroke-width="1" fill="none" stroke-linecap="round"/>';
    },
    t_milkfoam: function () {
      return '<path d="M13 38 Q19 30 28 34 Q36 28 44 34 Q49 32 51 38 L51 45 Q42 48 32 46 Q22 48 13 45 Z" fill="#FFF7E6" stroke="#C9B892" stroke-width="1.3"/>' +
        '<circle cx="21" cy="37.5" r="2" fill="rgba(255,255,255,.7)"/><circle cx="33" cy="35" r="1.6" fill="rgba(255,255,255,.65)"/><circle cx="42" cy="38" r="1.3" fill="rgba(255,255,255,.6)"/><path d="M19 42 q6 2.4 14 .6" stroke="#D6C7A6" stroke-width="1.1" fill="none" stroke-linecap="round"/>';
    },
    t_freshmilk: function () {
      return '<path d="M13 37 Q22 32 32 36 Q42 32 51 37 L51 44 Q40 47 32 45 Q23 47 13 44 Z" fill="#FDF9F0" stroke="#B9AE97" stroke-width="1.3"/>' +
        '<path d="M17 41 q5 3 10 0 q5 3 10 0 q4 2 8 .6" stroke="#D8CDB6" stroke-width="1.2" fill="none" stroke-linecap="round"/>';
    },
    t_cheese: function () {
      return '<path d="M13 38 Q19 30 28 34 Q36 28 44 34 Q49 32 51 38 L51 45 Q42 48 32 46 Q22 48 13 45 Z" fill="#F5DD93" stroke="#A8852B" stroke-width="1.3"/>' +
        '<circle cx="21" cy="38" r="1.3" fill="#DBA23F"/><circle cx="30" cy="36.4" r="1.1" fill="#DBA23F"/><circle cx="39" cy="38" r="1.4" fill="#DBA23F"/><circle cx="25" cy="41" r=".9" fill="#DBA23F"/><circle cx="35" cy="40.4" r="1" fill="#DBA23F"/><circle cx="43" cy="40.6" r=".9" fill="#DBA23F"/>';
    },
    t_sakura: function () {
      return rot(19.5, 62.5, 6.6, 6.6, 1.7, -8, '#F5C6D0', '#C68696') + rot(27.5, 67.5, 6.6, 6.6, 1.7, 6, '#F8D3DB', '#C68696') + rot(35.5, 62.5, 6.6, 6.6, 1.7, 10, '#F5C6D0', '#C68696') + rot(42.5, 67.5, 6, 6, 1.6, -8, '#F8D3DB', '#C68696') + rot(30.5, 55.5, 6, 6, 1.6, 0, '#F8D3DB', '#C68696') +
        '<g transform="translate(39 57)"><circle r="1.6" cx="0" cy="-2" fill="#FBE3E8" stroke="#C68696" stroke-width=".8"/><circle r="1.6" cx="1.9" cy="-.6" fill="#FBE3E8" stroke="#C68696" stroke-width=".8"/><circle r="1.6" cx="1.2" cy="1.6" fill="#FBE3E8" stroke="#C68696" stroke-width=".8"/><circle r="1.6" cx="-1.2" cy="1.6" fill="#FBE3E8" stroke="#C68696" stroke-width=".8"/><circle r="1.6" cx="-1.9" cy="-.6" fill="#FBE3E8" stroke="#C68696" stroke-width=".8"/></g>';
    },
    t_berry: function () {
      var pts = [[23, 65, 4.4], [31, 70, 4.2], [39, 64, 4.4], [45, 69, 3.6], [32, 57.5, 3.4]];
      var out = '';
      pts.forEach(function (p) {
        out += circ(p[0], p[1], p[2], '#B5304A', '#7E1F32', 1.1);
        out += circ(p[0] - 1.4, p[1] - 1.4, .8, 'rgba(255,255,255,.45)') + circ(p[0] + 1.5, p[1] + .8, .55, 'rgba(255,255,255,.3)') + circ(p[0] + .4, p[1] - 2, .5, 'rgba(255,255,255,.3)');
      });
      return out + '<path d="M32 52 q3 -3 7 -2 q-2 3 -6 3Z" fill="#8FB56A" stroke="#4E6B3C" stroke-width="1"/>';
    },
    t_chestnut: function () {
      return '<path d="M22 60 q4 -4 8 0 q4 4 2 9 q-2 4 -6 4 q-4 0 -6 -4 q-2 -5 2 -9Z" fill="#A9743F" stroke="#6B4523" stroke-width="1.1"/>' +
        '<path d="M37 63 q4 -4 8 0 q4 4 2 9 q-2 4 -6 4 q-4 0 -6 -4 q-2 -5 2 -9Z" fill="#B07A46" stroke="#6B4523" stroke-width="1.1"/>' +
        '<path d="M24 68 q3 2.4 6 .4 M39 71 q3 2.4 6 .4" stroke="#E7C79B" stroke-width="2" fill="none" stroke-linecap="round"/>';
    },
    t_pear: function () {
      return rot(20, 63, 6.4, 6.4, 1.8, -8, '#EFDDAE', '#B39A5E') + rot(28, 68, 6.4, 6.4, 1.8, 8, '#F3E4BE', '#B39A5E') + rot(36, 63, 6.4, 6.4, 1.8, 4, '#EFDDAE', '#B39A5E') + rot(43, 68, 5.8, 5.8, 1.6, -10, '#F3E4BE', '#B39A5E') + '<path d="M23 65.4 l2 1.4 M39 65.4 l2 1.4" stroke="rgba(255,255,255,.8)" stroke-width="1" stroke-linecap="round"/>';
    }
  };

  /* ================= 制作台小图标（按钮用） ================= */
  IC.ui = {
    shaker: '<span class="em-ic"><svg viewBox="0 0 24 24"><path class="k" fill="#E9DFC8" d="M8 8h8l1.6 3v8.4a1.6 1.6 0 0 1-1.6 1.6H8a1.6 1.6 0 0 1-1.6-1.6V11Z"/><rect class="k" fill="#C9B78F" x="7.4" y="4.6" width="9.2" height="3.4" rx="1.4"/><path class="k" d="M9.4 13.4h5.2M9.4 16.4h5.2" opacity=".55"/><path class="k" d="M4.4 6.6l1.4 1M19.6 6.6l-1.4 1"/></svg></span>',
    lid: '<span class="em-ic"><svg viewBox="0 0 24 24"><path class="k" fill="#FFFDF8" d="M5.4 9.4h13.2l-1 4.4H6.4Z"/><rect class="k" fill="#EDE3CC" x="4.6" y="14" width="14.8" height="3" rx="1.5"/></svg></span>',
    straw: '<span class="em-ic"><svg viewBox="0 0 24 24"><path class="k" d="M14 21l4-15M18 6l3-2.6"/><path class="k" d="M17 6.4 8.6 6"/><rect class="k" fill="#FFFDF8" x="5" y="9.4" width="12" height="3" rx="1.5" transform="rotate(-55 11 10.7)"/></svg></span>',
    clear: '<span class="em-ic"><svg viewBox="0 0 24 24"><path class="k" d="M6 6l12 12M18 6 6 18"/></svg></span>'
  };
})();

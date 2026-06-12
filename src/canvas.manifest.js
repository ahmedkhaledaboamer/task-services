export const manifest = {
  screens: {
    scr_b8sz44: { name: "المحرر والمعاينة", route: "/", position: { "x": 160, "y": 1820 } },
    scr_4vhxl3: { name: "الإعدادات", route: "/settings", position: { "x": 0, "y": 0 }, isDefaultRow: true }
  },
  sections: {
    sec_0yn7df: { name: "Editor and Preview", x: 0, y: 1600, width: 1520, height: 1180 }
  },
  layers: [
  { kind: "screen", id: "scr_4vhxl3" },
  { kind: "section", id: "sec_0yn7df", children: [
    { kind: "screen", id: "scr_b8sz44" }]
  }]

};
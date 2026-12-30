class Block {
  constructor(x, y, z, size = 3, color = "#5c6b73") {
    this.x = x;
    this.y = y;
    this.z = z;
    this.size = size;

    this.obj = document.createElement("a-box");
    this.obj.setAttribute("width", size);
    this.obj.setAttribute("height", size * 1.2);
    this.obj.setAttribute("depth", size);
    this.obj.setAttribute("position", { x: x, y: (size * 1.2) / 2, z: z });
    this.obj.setAttribute("color", color);

    scene.append(this.obj);
  }
}
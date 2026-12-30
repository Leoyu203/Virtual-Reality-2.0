class Shot {
  constructor() {
    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("radius", 0.14);
    this.obj.setAttribute("color", "#ffd166");

    let pos = camera.object3D.position;
    this.obj.setAttribute("position", { x: pos.x, y: pos.y - 0.1, z: pos.z });
    scene.append(this.obj);

    let theta = camera.object3D.rotation.y + Math.PI;
    let phi = camera.object3D.rotation.x;
    let v = 0.45;
    let v_xz = v * Math.cos(phi);

    this.dz = v_xz * Math.cos(theta);
    this.dx = v_xz * Math.sin(theta);
    this.dy = v * Math.sin(phi);
    this.life = 120;
  }

  fly() {
    this.obj.object3D.position.x += this.dx;
    this.obj.object3D.position.y += this.dy;
    this.obj.object3D.position.z += this.dz;
    this.life--;
  }

  remove() {
    if (this.obj && this.obj.parentNode) {
      this.obj.parentNode.removeChild(this.obj);
    }
  }
}
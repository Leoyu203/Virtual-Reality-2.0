class Monster {
  constructor(x, z, size = 3) {
    this.x = x;
    this.z = z;
    this.size = size;
    this.alive = true;

    this.obj = document.createElement("a-entity");
    this.obj.setAttribute("position", { x: x, y: 1.3, z: z });
    this.obj.setAttribute(
      "animation",
      "property: position; dir: alternate; dur: 1400; loop: true; to: " +
        `${x} 1.65 ${z}; easing: easeInOutSine`
    );

    this.body = document.createElement("a-sphere");
    this.body.setAttribute("radius", 0.75);
    this.body.setAttribute("color", "#c1121f");

    this.leftEye = document.createElement("a-sphere");
    this.leftEye.setAttribute("radius", 0.16);
    this.leftEye.setAttribute("position", "-0.25 0.2 0.62");
    this.leftEye.setAttribute("color", "#fdf0d5");

    this.rightEye = document.createElement("a-sphere");
    this.rightEye.setAttribute("radius", 0.16);
    this.rightEye.setAttribute("position", "0.25 0.2 0.62");
    this.rightEye.setAttribute("color", "#fdf0d5");

    this.leftHorn = document.createElement("a-cone");
    this.leftHorn.setAttribute("radius-bottom", 0.14);
    this.leftHorn.setAttribute("radius-top", 0.02);
    this.leftHorn.setAttribute("height", 0.55);
    this.leftHorn.setAttribute("position", "-0.42 0.78 0");
    this.leftHorn.setAttribute("rotation", "0 0 20");
    this.leftHorn.setAttribute("color", "#ffb703");

    this.rightHorn = document.createElement("a-cone");
    this.rightHorn.setAttribute("radius-bottom", 0.14);
    this.rightHorn.setAttribute("radius-top", 0.02);
    this.rightHorn.setAttribute("height", 0.55);
    this.rightHorn.setAttribute("position", "0.42 0.78 0");
    this.rightHorn.setAttribute("rotation", "0 0 -20");
    this.rightHorn.setAttribute("color", "#ffb703");

    this.obj.append(this.body);
    this.obj.append(this.leftEye);
    this.obj.append(this.rightEye);
    this.obj.append(this.leftHorn);
    this.obj.append(this.rightHorn);

    this.body.addEventListener("mouseenter", () => {
      if (this.alive) this.body.setAttribute("color", "#ff595e");
    });

    this.body.addEventListener("mouseleave", () => {
      if (this.alive) this.body.setAttribute("color", "#c1121f");
    });

    this.body.addEventListener("click", () => {
      if (this.alive) this.defeat();
    });

    scene.append(this.obj);
  }

  defeat() {
    if (!this.alive) return;
    this.alive = false;

    this.obj.setAttribute(
      "animation__defeat",
      "property: scale; to: 0.01 0.01 0.01; dur: 250; easing: easeInQuad"
    );

    setTimeout(() => {
      this.obj.setAttribute("visible", false);
    }, 260);

    updateMonsterCounter();
  }
}
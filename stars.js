export function createStars(glowCtx) {
    const stars = [];
  for (let i = 0; i < canvas.width; i+=1) {
    for (let j = 0; j < canvas.height; j+=1) {
      const [brightness, size, createStar] = [Math.random(), Math.random(), Math.random()];
      if (Math.pow(createStar,3) > 0.99) {
        glowCtx.fillStyle = `rgb(${brightness*255},${brightness*255},${brightness*255})`;
        glowCtx.fillRect(i, j,1+3*Math.pow(size, 16), 1+3*Math.pow(size, 16));
      }
    }
  }
  return stars;
}

export function renderStars(ctx, stars) {
  for (const star in stars) {
    const brightness = stars[star][2];
    const size = stars[star][3];
    ctx.fillStyle = `rgb(${brightness*255},${brightness*255},${brightness*255})`;
    ctx.fillRect(stars[star][0], stars[star][1], size, size);
  }
}
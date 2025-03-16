import type { OptionData } from './create-option';

type WheelOptions = {
  canvas: HTMLCanvasElement;
  options: OptionData[];
  duration: number;
  onSpinEnd: (option: OptionData) => void;
  onUpdate: (optionTitle: string) => void;
}

export function createWheel({
  canvas,
  options,
  duration,
  onSpinEnd,
  onUpdate,
}: WheelOptions): {
  spinWheel: (customDuration?: number) => void;
} {
  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Unable to get 2d context.');
  }

  let startAngle = 0;
  let isSpinning = false;
  let spinVelocity = 0;
  const totalWeight = options.reduce((sum, option) => sum + option.weight, 0);
  const colors = options.map(() => getRandomColor());

  drawWheel();

  return { spinWheel };

  function drawWheel(): void {
    if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    let currentAngle = startAngle;

    options.forEach((option, i) => {
      const sliceAngle = (option.weight / totalWeight) * (Math.PI * 2);
      drawSlice(currentAngle, sliceAngle, colors[i], option);
      drawSliceBorder(currentAngle, sliceAngle);
      currentAngle += sliceAngle;
    });

    drawCenterCircle();
    drawPointer();
  }

  function drawSlice(
    startAngle: number,
    sliceAngle: number,
    color: string,
    option: OptionData,
  ): void {
    if (!context) return;
    const radius = canvas.width / 2;
    context.beginPath();
    context.moveTo(radius, radius);
    context.arc(radius, radius, radius, startAngle, startAngle + sliceAngle);
    context.closePath();
    context.fillStyle = color;
    context.fill();

    drawText(option.title, startAngle, sliceAngle);
  }

  function drawSliceBorder(startAngle: number, sliceAngle: number): void {
    if (!context) return;
    const radius = canvas.width / 2;
    context.beginPath();
    context.moveTo(radius, radius);
    context.arc(radius, radius, radius, startAngle, startAngle + sliceAngle);
    context.closePath();
    context.strokeStyle = 'black';
    context.lineWidth = 2;
    context.stroke();
  }

  function drawText(
    text: string,
    startAngle: number,
    sliceAngle: number,
  ): void {
    if (!context) return;
    const radius = canvas.width / 2;
    context.save();
    context.translate(radius, radius);
    context.rotate(startAngle + sliceAngle / 2);
    context.textAlign = 'right';
    context.fillStyle = 'white';
    context.font = '14px Montserrat';

    const maxTextWidth = radius - 40;
    const truncatedText = truncateText(context, text, maxTextWidth);

    context.fillText(truncatedText, radius - 10, 5);
    context.restore();
  }

  function truncateText(
    context: CanvasRenderingContext2D,
    text: string,
    maxWidth: number,
  ): string {
    let ellipsis = '...';
    let textWidth = context.measureText(text).width;
    let ellipsisWidth = context.measureText(ellipsis).width;
    if (textWidth <= maxWidth) {
      return text;
    }
    while (text.length > 0 && textWidth + ellipsisWidth > maxWidth) {
      text = text.slice(0, -1);
      textWidth = context.measureText(text).width;
    }
    return text + ellipsis;
  }

  function drawPointer(): void {
    if (!context) return;
    const pointerHeight = 30;
    const pointerWidth = 40;
    context.fillStyle = '#202020';
    context.beginPath();
    context.moveTo(canvas.width / 2 - pointerWidth / 2, 0);
    context.lineTo(canvas.width / 2 + pointerWidth / 2, 0);
    context.lineTo(canvas.width / 2, pointerHeight);
    context.closePath();
    context.fill();
    context.lineWidth = 5;
    context.strokeStyle = '#000000';
    context.stroke();
  }

  function drawCenterCircle(): void {
    if (!context) return;
    const radius = 30;
    context.beginPath();
    context.arc(canvas.width / 2, canvas.height / 2, radius, 0, Math.PI * 2);
    context.fillStyle = '#202020';
    context.fill();
    context.lineWidth = 5;
    context.strokeStyle = '#000000';
    context.stroke();
  }

  function getRandomColor(): string {
    return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
  }

  function spinWheel(customDuration: number = duration): void {
    if (!isSpinning) {
      isSpinning = true;

      const totalRotation = Math.PI * customDuration * 0.18;
      const maxVelocity = totalRotation / (customDuration * 1.4);

      const startTime = Date.now();
      animateWheel(startTime, customDuration, maxVelocity);
    }
  }

  function animateWheel(
    startTime: number,
    spinDuration: number,
    maxVelocity: number,
  ): void {
    const elapsed = (Date.now() - startTime) / 1000;

    if (elapsed < spinDuration) {
      const progress = elapsed / spinDuration;
      const easedProgress = easeOutQuad(progress);

      spinVelocity = maxVelocity * (1 - easedProgress); 

      startAngle += spinVelocity;
      requestAnimationFrame(() =>
        animateWheel(startTime, spinDuration, maxVelocity),
      );
    } else {
      isSpinning = false;
      spinVelocity = 0;
      const pickedOption = getPickedOption();
      onSpinEnd(pickedOption);
    }

    drawWheel();
    onUpdate(getPickedOption().title);
  }

  function easeOutQuad(t: number): number {
    return 1 - (1 - t) * (1 - t);
  }

  function getPickedOption(): OptionData {
    let pointerAngle = (-Math.PI / 2 - startAngle) % (Math.PI * 2);
    if (pointerAngle < 0) pointerAngle += Math.PI * 2;
    let currentAngle = 0;

    for (const option of options) {
      const sliceAngle = (option.weight / totalWeight) * (Math.PI * 2);
      if (
        pointerAngle >= currentAngle &&
        pointerAngle < currentAngle + sliceAngle
      ) {
        return option;
      }
      currentAngle += sliceAngle;
    }

    return options[0];
  }
}
